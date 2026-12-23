'use client';

import {useEffect, useMemo, useState} from 'react';
import {Player} from '@remotion/player';
import {Reel} from '../src/remotion/Reel';

const ideas = [
  {name:'First impressions',headline:'Your website is your first impression.',subheadline:'Make it clear. Make it memorable. Make customers trust your business.'},
  {name:'More enquiries',headline:'Turn more visitors into real enquiries.',subheadline:'A focused website guides customers from first click to first conversation.'},
  {name:'Stand out',headline:'Your business deserves a better online presence.',subheadline:'Premium design. Clear messaging. A website built around your customers.'},
];
const themes = [
  {id:'luxury',name:'Luxury Noir',detail:'Black, gold and elegant typography'},
  {id:'kinetic',name:'Color Motion',detail:'Bold gradients and kinetic type'},
  {id:'device',name:'3D Showcase',detail:'Floating website and device mockups'},
];

export default function Home(){
  const [section,setSection]=useState('overview');
  const [headline,setHeadline]=useState(ideas[0].headline);
  const [subheadline,setSubheadline]=useState(ideas[0].subheadline);
  const [theme,setTheme]=useState('luxury');
  const [ideaIndex,setIdeaIndex]=useState(0);
  const [voiceMode,setVoiceMode]=useState('graham');
  const [voiceStatus,setVoiceStatus]=useState('');
  const [audioSrc,setAudioSrc]=useState('');
  const [audioName,setAudioName]=useState('');
  const [generating,setGenerating]=useState(false);
  const [saved,setSaved]=useState(false);
  const [browserVoice,setBrowserVoice]=useState('loading');
  const [duration,setDuration]=useState(45);
  const [prompt,setPrompt]=useState('Create a premium Instagram Reel showing why local businesses need a professional website.');
  const [storyboard,setStoryboard]=useState(null);
  const [storyboardStatus,setStoryboardStatus]=useState('');
  const [storyboardLoading,setStoryboardLoading]=useState(false);

  useEffect(()=>{
    try {
      const savedDraft=localStorage.getItem('novyra-reel-draft');
      if(savedDraft){
        const d=JSON.parse(savedDraft);
        if(d.headline)setHeadline(d.headline);
        if(d.subheadline)setSubheadline(d.subheadline);
        if(d.theme)setTheme(d.theme);
        if(d.duration)setDuration(d.duration);
      }
    } catch {}
    if(typeof window!=='undefined' && 'speechSynthesis' in window){
      const update=()=>setBrowserVoice(window.speechSynthesis.getVoices().length?'ready':'loading');
      update(); window.speechSynthesis.onvoiceschanged=update;
    } else setBrowserVoice('unavailable');
  },[]);

  useEffect(()=>()=>{if(audioSrc && audioSrc.startsWith('blob:')) URL.revokeObjectURL(audioSrc);},[audioSrc]);

  const props=useMemo(()=>({
    headline,subheadline,brand:'NOVYRA DIGITAL STUDIO',theme,audioSrc,durationSeconds:duration
  }),[headline,subheadline,theme,audioSrc,duration]);
  const durationInFrames=duration*30;

  const saveDraft=()=>{
    localStorage.setItem('novyra-reel-draft',JSON.stringify({headline,subheadline,theme,duration}));
    setSaved(true); setTimeout(()=>setSaved(false),2200);
  };
  const useIdea=()=>{
    const next=(ideaIndex+1)%ideas.length; setIdeaIndex(next);
    setHeadline(ideas[next].headline); setSubheadline(ideas[next].subheadline);
  };
  const previewBrowserVoice=()=>{
    if(!('speechSynthesis' in window)){setVoiceStatus('This browser does not provide speech preview.');return;}
    window.speechSynthesis.cancel();
    const utterance=new SpeechSynthesisUtterance(headline+' '+subheadline);
    utterance.lang='en-US'; utterance.rate=.94; utterance.pitch=.92;
    const voices=window.speechSynthesis.getVoices();
    const male=voices.find(v=>/male|david|mark|guy|daniel/i.test(v.name));
    if(male)utterance.voice=male;
    utterance.onstart=()=>setVoiceStatus('Browser voice preview playing. This preview is not embedded in the MP4.');
    utterance.onend=()=>setVoiceStatus('Browser voice preview finished. It is not an exportable voice track.');
    window.speechSynthesis.speak(utterance);
  };
  const generateGraham=async()=>{
    if(!headline.trim() || !subheadline.trim()){setVoiceStatus('Add your script before generating voice-over.');return;}
    setGenerating(true);setVoiceStatus('Generating Graham voice-over…');
    try{
      const response=await fetch('/api/voice',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:headline+' '+subheadline})});
      if(!response.ok){
        let message='Voice generation failed.';
        try{const data=await response.json();message=data.error||message;}catch{}
        throw new Error(message);
      }
      const blob=await response.blob();
      const url=URL.createObjectURL(blob);
      setAudioSrc(url);setAudioName('NOVYRA-Graham-voiceover.mp3');
      setVoiceStatus('Graham voice-over ready and added to the video preview.');
    }catch(error){setVoiceStatus(error.message||'Voice generation failed.');}
    finally{setGenerating(false);}
  };

  const generateStoryboard=async()=>{
    if(!prompt.trim()){setStoryboardStatus('Write a prompt first.');return;}
    setStoryboardLoading(true);setStoryboardStatus('Claude is planning your video scenes…');setStoryboard(null);
    try{
      const response=await fetch('/api/storyboard',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt,duration,style:theme==='luxury'?'luxury noir, premium cinematic':theme==='kinetic'?'bold kinetic motion graphics':'3D website showcase',language:'English'})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||'Claude storyboard generation failed.');
      setStoryboard(data.storyboard);
      setHeadline(data.storyboard.headline||data.storyboard.title||'');
      setSubheadline(data.storyboard.subheadline||data.storyboard.hook||'');
      setVoiceStatus('');
      setStoryboardStatus('Storyboard created by Claude. Original video footage still needs a video-generation provider.');
    }catch(error){setStoryboardStatus(error.message||'Storyboard generation failed.');}
    finally{setStoryboardLoading(false);}
  };

  const uploadVoice=(file)=>{
    if(!file)return;
    if(!file.type.startsWith('audio/')){setVoiceStatus('Please choose an audio file.');return;}
    const url=URL.createObjectURL(file);
    setAudioSrc(url);setAudioName(file.name);setVoiceStatus('Uploaded voice-over added to the video preview.');
  };
  const nav=[['overview','Overview','◫'],['create','Create Reel','✦'],['library','Content Library','▤'],['schedule','Publishing','◷'],['settings','Settings','⚙']];

  return <main className="app-shell">
    <aside className="sidebar">
      <div className="brand-lockup"><div className="brand-mark">N.</div><div><div className="brand-name">NOVYRA</div><div className="brand-sub">CONTENT STUDIO</div></div></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="side-nav">{nav.map(([id,label,icon])=><button key={id} className={'nav-item '+(section===id?'active':'')} onClick={()=>setSection(id)}><span className="nav-icon">{icon}</span>{label}{id==='create'&&<span className="nav-plus">+</span>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="connected-card"><span className="live-dot"></span><div><b>Instagram</b><small>@novyra.digitalstudio</small></div><span className="connected-check">✓</span></div><div className="profile-row"><div className="avatar">N</div><div><b>NOVYRA Studio</b><small>Creator workspace</small></div><span className="more">•••</span></div></div>
    </aside>

    <section className="main-area">
      <header className="topbar"><div className="crumb">Workspace <span>/</span> {nav.find(n=>n[0]===section)?.[1]}</div><div className="top-actions"><span className="plan-chip"><span className="live-dot"></span> LOCAL PREVIEW</span><button className="icon-btn" aria-label="Notifications">♧</button><div className="avatar small">N</div></div></header>

      {section==='overview'&&<div className="content-wrap">
        <div className="welcome-row"><div><div className="eyebrow">WEDNESDAY · CREATIVE WORKSPACE</div><h1>Good afternoon.</h1><p className="muted">Your next NOVYRA story starts here.</p></div><button className="primary-btn" onClick={()=>setSection('create')}>＋ Create a Reel</button></div>
        <div className="hero-card"><div className="hero-copy"><div className="hero-kicker"><span className="live-dot"></span> YOUR DAILY CONTENT WORKFLOW</div><h2>Make your brand<br/><em>impossible to ignore.</em></h2><p>Build premium vertical videos with motion design, voice-over and captions — all in one workspace.</p><button className="hero-btn" onClick={()=>setSection('create')}>Open Reel Studio <span>↗</span></button></div><div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="hero-device"><div className="device-top"><i></i><i></i><i></i></div><div className="device-brand">N.</div><div className="device-line"></div><div className="device-title">DIGITAL<br/>EXPERIENCE</div><div className="device-button">EXPLORE</div></div><div className="hero-floating">MOTION<br/>STUDIO <span>✦</span></div></div></div>
        <div className="section-heading"><div><h3>Studio overview</h3><p className="muted">Your content pipeline at a glance.</p></div><span className="muted tiny">LIVE WORKSPACE STATUS</span></div>
        <div className="stats-grid"><div className="stat-card"><div className="stat-top"><span>Drafts saved</span><span className="stat-icon">▤</span></div><strong>01</strong><small>Stored in this browser</small></div><div className="stat-card"><div className="stat-top"><span>Voice-over</span><span className="stat-icon">◖</span></div><strong>{audioSrc?'Ready':'Setup'}</strong><small>{audioSrc?'Audio attached to preview':'Choose a voice source'}</small></div><div className="stat-card"><div className="stat-top"><span>Video renderer</span><span className="stat-icon">▣</span></div><strong>Preview</strong><small>MP4 worker not connected</small></div><div className="stat-card"><div className="stat-top"><span>Instagram</span><span className="stat-icon">◎</span></div><strong>Linked</strong><small>Publishing API setup pending</small></div></div>
        <div className="bottom-grid"><div className="panel"><div className="panel-head"><div><h3>Quick start</h3><p className="muted">Go from idea to a video preview.</p></div><span className="panel-mark">✦</span></div><div className="quick-steps"><button onClick={()=>setSection('create')}><span>01</span><div><b>Write your message</b><small>Start with a clear customer-focused idea.</small></div><i>↗</i></button><button onClick={()=>setSection('create')}><span>02</span><div><b>Choose a visual style</b><small>Luxury, kinetic or device showcase.</small></div><i>↗</i></button><button onClick={()=>setSection('create')}><span>03</span><div><b>Add your voice-over</b><small>Generate Graham audio or upload a track.</small></div><i>↗</i></button></div></div><div className="panel status-panel"><div className="panel-head"><div><h3>Integrations</h3><p className="muted">Connected services and remaining setup.</p></div></div><div className="integration-row"><div className="integration-icon instagram">◎</div><div><b>Instagram</b><small>@novyra.digitalstudio</small></div><span className="tag connected">CONNECTED</span></div><div className="integration-row"><div className="integration-icon metricool">M</div><div><b>Metricool</b><small>Connected in ChatGPT, app token not added</small></div><span className="tag pending">SETUP</span></div><div className="integration-row"><div className="integration-icon voice">◖</div><div><b>Graham voice</b><small>ElevenLabs API plan restriction</small></div><span className="tag pending">CHECK</span></div></div></div>
      </div>}

      {section==='create'&&<div className="content-wrap create-wrap">
        <div className="page-title-row"><div><div className="eyebrow">REMOTION VIDEO WORKSPACE</div><h1>Create your next Reel.</h1><p className="muted">Design a vertical video, add narration and preview the complete timeline.</p></div><button className="secondary-btn" onClick={saveDraft}>▣ {saved?'Saved':'Save draft'}</button></div>
        <div className="studio-layout">
          <div className="editor-column">

            <div className="panel editor-panel">
              <div className="step-title"><span>✦</span><div><h3>Describe your video</h3><small>Write any idea. Claude will create a unique scene plan.</small></div></div>
              <label className="field-label">Your prompt</label>
              <textarea className="text-field" value={prompt} onChange={e=>setPrompt(e.target.value)} rows={5} maxLength={4000} placeholder="Describe the video you want to create…"/>
              <div className="field-meta"><span>Be specific about the story, visuals and message.</span><span>{prompt.length}/4000</span></div>
              <button className="primary-btn wide" disabled={storyboardLoading} onClick={generateStoryboard}>{storyboardLoading?'✦ Claude is creating your storyboard…':'✦ Generate video plan with Claude'}</button>
              {storyboardStatus&&<div className="voice-feedback">{storyboardStatus}</div>}
              {storyboard&&<div className="storyboard-result">
                <div className="storyboard-heading"><span className="tag connected">CLAUDE READY</span><b>{storyboard.title}</b></div>
                <p><strong>Hook:</strong> {storyboard.hook}</p>
                <p><strong>Voice-over:</strong> {storyboard.voiceover}</p>
                <div className="scene-list">{storyboard.scenes.map((scene,index)=><div className="scene-card" key={index}><div className="scene-meta"><b>SCENE {String(index+1).padStart(2,'0')}</b><span>{scene.time}</span></div><p>{scene.purpose}</p><small>{scene.visual_prompt}</small><div className="scene-overlay">ON-SCREEN: {scene.on_screen_text}</div></div>)}</div>
                <p><strong>CTA:</strong> {storyboard.cta}</p>
              </div>}
            </div>

            <div className="panel editor-panel"><div className="step-title"><span>01</span><div><h3>Reel content</h3><small>Build the message that drives the story.</small></div></div>
              <label className="field-label">Main headline</label><textarea className="text-field headline-field" value={headline} onChange={e=>setHeadline(e.target.value)} maxLength={90}/>
              <div className="field-meta"><span>Keep it short and memorable.</span><span>{headline.length}/90</span></div>
              <label className="field-label">Supporting message</label><textarea className="text-field" value={subheadline} onChange={e=>setSubheadline(e.target.value)} maxLength={180}/>
              <div className="field-meta"><span>One clear benefit for the customer.</span><span>{subheadline.length}/180</span></div>
              <button className="text-action" onClick={useIdea}>↻ Use another script idea</button>
            </div>
            <div className="panel editor-panel"><div className="step-title"><span>02</span><div><h3>Visual direction</h3><small>Choose the look and feel of your Reel.</small></div></div>
              <div className="theme-grid">{themes.map(t=><button key={t.id} className={'theme-option '+(theme===t.id?'selected':'')} onClick={()=>setTheme(t.id)}><div className={'theme-thumb '+t.id}><div className="thumb-shape"></div><span>N.</span></div><b>{t.name}</b><small>{t.detail}</small>{theme===t.id&&<i className="selected-check">✓</i>}</button>)}</div>
              <div className="duration-row"><label className="field-label">Video duration</label><div className="duration-options">{[30,45,60].map(d=><button key={d} className={duration===d?'chosen':''} onClick={()=>setDuration(d)}>{d}s</button>)}</div></div>
            </div>
            <div className="panel editor-panel"><div className="step-title"><span>03</span><div><h3>Voice-over & audio</h3><small>Add narration to bring your video to life.</small></div></div>
              <div className="voice-choice"><button className={voiceMode==='graham'?'voice-card chosen':'voice-card'} onClick={()=>setVoiceMode('graham')}><span className="voice-avatar">G</span><span><b>Graham</b><small>Deep commercial narrator · English</small></span><span className="voice-state">ELEVENLABS</span></button><button className={voiceMode==='upload'?'voice-card chosen':'voice-card'} onClick={()=>setVoiceMode('upload')}><span className="voice-avatar upload">↑</span><span><b>Upload voice-over</b><small>Use an existing MP3 or WAV file</small></span><span className="voice-state">YOUR AUDIO</span></button></div>
              {voiceMode==='graham'?<><button className="primary-btn wide" disabled={generating} onClick={generateGraham}>{generating?'Generating voice-over…':'◖ Generate Graham voice-over'}</button><p className="helper-note">Graham is an ElevenLabs library voice. Your current Free API plan returned “paid_plan_required”; this button will work after the account plan permits API use.</p><button className="text-action" onClick={previewBrowserVoice}>▶ Preview a basic browser voice (not added to MP4)</button></>:<div className="upload-zone"><input type="file" accept="audio/*" onChange={e=>uploadVoice(e.target.files?.[0])}/><b>Drop your narration here</b><small>MP3, WAV, M4A or other browser-supported audio</small></div>}
              {voiceStatus&&<div className={'voice-feedback '+(voiceStatus.includes('ready')||voiceStatus.includes('added')?'success':'')}>{voiceStatus}</div>}
              {audioSrc&&<div className="audio-ready"><span className="live-dot"></span><div><b>{audioName||'Voice-over attached'}</b><small>Included in the Remotion preview</small></div><a href={audioSrc} download={audioName||'novyra-voiceover.mp3'}>Download ↗</a></div>}
            </div>
          </div>
          <div className="preview-column"><div className="panel preview-panel"><div className="preview-header"><div><div className="eyebrow">LIVE COMPOSITION</div><h3>Video preview</h3></div><span className="preview-live"><i></i> LIVE</span></div><div className="preview-frame"><Player key={theme+audioSrc+duration} component={Reel} inputProps={props} durationInFrames={durationInFrames} fps={30} compositionWidth={1080} compositionHeight={1920} style={{width:'100%',height:'100%'}} controls loop clickToPlay/></div><div className="preview-meta"><span>9:16 VERTICAL</span><span>1080 × 1920</span><span>30 FPS</span><span>{duration} SEC</span></div><div className="export-area"><button className="export-btn" disabled>↓ Export MP4 <span>RENDER WORKER NEEDED</span></button><p>Preview is live. MP4 export is not enabled until a secure Remotion rendering worker and storage are connected.</p></div></div>
            <div className="panel checklist-panel"><h3>Before publishing</h3><div className="check-row"><span className="check-done">✓</span><span>Script and visual style</span><b>READY</b></div><div className="check-row"><span className={audioSrc?'check-done':'check-wait'}>{audioSrc?'✓':'○'}</span><span>Voice-over audio</span><b>{audioSrc?'READY':'PENDING'}</b></div><div className="check-row"><span className="check-wait">○</span><span>MP4 render and storage</span><b>PENDING</b></div><div className="check-row"><span className="check-wait">○</span><span>Metricool publishing API</span><b>PENDING</b></div></div>
          </div>
        </div>
      </div>}

      {section==='library'&&<div className="content-wrap"><div className="page-title-row"><div><div className="eyebrow">YOUR CREATIVE ASSETS</div><h1>Content library.</h1><p className="muted">Drafts and generated assets saved in this browser.</p></div><button className="primary-btn" onClick={()=>setSection('create')}>＋ New Reel</button></div><div className="empty-library"><div className="empty-icon">▤</div><h2>Your library is ready.</h2><p>Saved drafts stay in this browser for now. Cloud media storage will be connected with the rendering pipeline.</p><button className="secondary-btn" onClick={()=>setSection('create')}>Create your first Reel</button></div></div>}

      {section==='schedule'&&<div className="content-wrap"><div className="eyebrow">PUBLISHING WORKFLOW</div><h1>Publishing calendar.</h1><p className="muted">Your Instagram account is connected through Metricool, but the dashboard publishing API is not configured yet.</p><div className="panel schedule-panel"><div className="schedule-icon">◷</div><h2>Ready when the render pipeline is connected.</h2><p>Once MP4 rendering, public video storage and Metricool API credentials are configured, this page can schedule Reels to @novyra.digitalstudio.</p><div className="schedule-list"><span>Instagram account <b>CONNECTED</b></span><span>Metricool app token <b>NEEDED</b></span><span>MP4 render worker <b>NEEDED</b></span><span>Daily publishing time <b>NOT SET</b></span></div></div></div>}

      {section==='settings'&&<div className="content-wrap"><div className="eyebrow">WORKSPACE CONFIGURATION</div><h1>Studio settings.</h1><p className="muted">Brand identity, audio and publishing connections.</p><div className="settings-grid"><div className="panel setting-card"><h3>Brand identity</h3><label className="field-label">Brand name</label><input className="text-field" value="NOVYRA DIGITAL STUDIO" readOnly/><label className="field-label">Brand tagline</label><input className="text-field" value="Digital experiences that move businesses forward." readOnly/><small>Brand settings are currently fixed in the composition.</small></div><div className="panel setting-card"><h3>Audio provider</h3><div className="integration-row"><div className="voice-avatar">G</div><div><b>Graham · ElevenLabs</b><small>Library voice requires an eligible API plan.</small></div><span className="tag pending">RESTRICTED</span></div><div className="integration-row"><div className="voice-avatar upload">↑</div><div><b>Custom audio upload</b><small>Supported in the video preview.</small></div><span className="tag connected">AVAILABLE</span></div></div></div></div>}
      <footer className="footer"><span>© 2026 NOVYRA DIGITAL STUDIO</span><span>CREATIVE WORKSPACE · POWERED BY REMOTION</span></footer>
    </section>
  </main>;
}
