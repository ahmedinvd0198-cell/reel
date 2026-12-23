export const runtime = 'nodejs';
export const maxDuration = 60;

export async function POST(request) {
  try {
    const { prompt, duration = 45, style = 'premium cinematic', language = 'English' } = await request.json();
    if (typeof prompt !== 'string' || !prompt.trim()) return Response.json({ error: 'Write a video prompt first.' }, { status: 400 });
    if (prompt.length > 4000) return Response.json({ error: 'Keep the prompt under 4,000 characters.' }, { status: 400 });
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) return Response.json({ error: 'Claude API key is not configured on this project.' }, { status: 503 });
    const userPrompt = 'Create a ' + duration + '-second 9:16 Instagram Reel storyboard in ' + language + ', visual direction: ' + style + '.\nUser idea: ' + prompt.trim() + '\n\nReturn only valid JSON with this shape: {"title":"short concept title","hook":"opening hook","headline":"main headline","subheadline":"supporting message","voiceover":"complete narration","caption":"social caption","cta":"call to action","scenes":[{"time":"0-5s","purpose":"scene purpose","visual_prompt":"standalone original-footage generation prompt including subject, setting, camera movement, lighting and mood","on_screen_text":"brief text","voiceover_line":"narration for this scene"}]}. Create 4 to 7 visually distinct scenes covering the full duration. Keep text concise. Never claim footage has already been generated.';
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 3500,
        system: 'You are a premium short-form video creative director for NOVYRA Digital Studio. Convert the prompt into a practical, original vertical-video storyboard. Return only valid JSON, without markdown fences.',
        messages: [{ role: 'user', content: userPrompt }]
      })
    });
    const payload = await response.json();
    if (!response.ok) return Response.json({ error: payload?.error?.message || 'Claude API request failed.' }, { status: response.status });
    const raw = (payload?.content || []).filter(item => item.type === 'text').map(item => item.text).join('\n').trim();
    const cleaned = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
    let storyboard;
    try { storyboard = JSON.parse(cleaned); } catch { return Response.json({ error: 'Claude returned an unreadable storyboard. Try a clearer prompt.' }, { status: 502 }); }
    if (!Array.isArray(storyboard?.scenes)) return Response.json({ error: 'Claude response did not contain a valid scene list.' }, { status: 502 });
    return Response.json({ storyboard, provider: 'Claude Sonnet 4.6' }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return Response.json({ error: error?.message || 'Unexpected storyboard generation error.' }, { status: 500 });
  }
}