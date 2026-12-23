export const runtime = 'nodejs';
export const maxDuration = 60;

const GRAHAM_VOICE_ID = 'vPHJHlEo7RKz4YtJl2r8';

export async function POST(request) {
  try {
    const {text} = await request.json();
    if (typeof text !== 'string' || !text.trim()) {
      return Response.json({error:'Add a script before generating voice-over.'},{status:400});
    }
    if (text.length > 1800) {
      return Response.json({error:'Keep this Reel narration under 1,800 characters.'},{status:400});
    }
    const apiKey = process.env.ELEVENLABS_API_KEY;
    if (!apiKey) {
      return Response.json({error:'ElevenLabs API key is not configured on this project.'},{status:503});
    }

    const response = await fetch('https://api.elevenlabs.io/v1/text-to-speech/'+GRAHAM_VOICE_ID, {
      method:'POST',
      headers:{
        'xi-api-key':apiKey,
        'Content-Type':'application/json',
        'Accept':'audio/mpeg'
      },
      body:JSON.stringify({
        text:text.trim(),
        model_id:'eleven_multilingual_v2',
        voice_settings:{
          stability:0.58,
          similarity_boost:0.78,
          style:0.22,
          use_speaker_boost:true
        }
      })
    });

    if (!response.ok) {
      let details = '';
      try { details = await response.text(); } catch {}
      if (response.status === 402 || details.includes('paid_plan_required')) {
        return Response.json({
          error:'ElevenLabs blocked Graham: this library voice requires an eligible paid API plan. No audio was generated or charged.'
        },{status:402});
      }
      return Response.json({error:'ElevenLabs voice generation failed ('+response.status+'). '+details.slice(0,300)},{status:response.status});
    }

    const audio = await response.arrayBuffer();
    return new Response(audio,{
      status:200,
      headers:{
        'Content-Type':'audio/mpeg',
        'Content-Disposition':'attachment; filename="novyra-graham-voiceover.mp3"',
        'Cache-Control':'no-store'
      }
    });
  } catch (error) {
    return Response.json({error:error?.message||'Unexpected voice generation error.'},{status:500});
  }
}
