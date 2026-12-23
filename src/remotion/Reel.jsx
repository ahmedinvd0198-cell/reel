import React from 'react';
import {AbsoluteFill, Audio, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const GOLD='#d9bd83';
const clamp={extrapolateRight:'clamp',extrapolateLeft:'clamp'};

const LuxuryScene=({frame,headline,subheadline,scene,brand})=>{
  const fade=interpolate(frame,[0,20],[0,1],clamp);
  const rise=interpolate(frame,[0,28],[55,0],clamp);
  const spin=frame*.22;
  const titles=[headline,'A stronger first impression.','A better way to win trust.'];
  const lines=[subheadline,'Modern design that makes your business memorable.','Clear messaging. Thoughtful design. More confidence.'];
  return <AbsoluteFill style={{background:'#08090b',color:'#f7f2e8',fontFamily:'Arial',padding:76,justifyContent:'space-between',overflow:'hidden'}}>
    <AbsoluteFill style={{background:'radial-gradient(ellipse at 73% 40%,#574327 0%,#20190f 24%,#08090b 66%)'}}/>
    <div style={{position:'absolute',width:650,height:650,border:'1px solid #c5a76a55',borderRadius:'50%',right:-340,top:190,transform:'rotate('+spin+'deg)',opacity:.5}}/>
    <div style={{position:'absolute',width:500,height:500,border:'1px solid #c5a76a33',borderRadius:'50%',right:-260,top:260,transform:'rotate('+(-spin*1.5)+'deg)',opacity:.6}}/>
    <div style={{zIndex:2,display:'flex',justifyContent:'space-between',alignItems:'center'}}><span style={{fontSize:31,letterSpacing:7,color:GOLD,fontWeight:800}}>N.</span><span style={{fontSize:15,letterSpacing:4,color:'#c9b88e'}}>WEBSITE DESIGN</span></div>
    <div style={{zIndex:2,opacity:fade,transform:'translateY('+rise+'px)'}}>
      <div style={{fontSize:18,letterSpacing:5,color:GOLD,marginBottom:30}}>GROW YOUR DIGITAL PRESENCE</div>
      <div style={{fontSize:74,fontWeight:800,lineHeight:1.04,maxWidth:880,letterSpacing:-2}}>{titles[scene]}</div>
      <div style={{fontSize:29,color:'#c9c1b5',marginTop:34,maxWidth:780,lineHeight:1.4}}>{lines[scene]}</div>
      <div style={{marginTop:62,width:300,height:5,background:'#443721',borderRadius:5}}><div style={{height:5,width:Math.min(100,(frame/450)*100)+'%',background:GOLD,borderRadius:5}}/></div>
    </div>
    <div style={{zIndex:2,borderTop:'1px solid #5c4b30',paddingTop:24,display:'flex',justifyContent:'space-between',fontSize:15,letterSpacing:3,color:GOLD}}><span>{brand}</span><span>LET'S BUILD ↗</span></div>
  </AbsoluteFill>;
};

const KineticScene=({frame,headline,subheadline,scene,brand})=>{
  const pop=interpolate(frame%450,[0,18],[.75,1],clamp);
  const title=scene===0?headline:scene===1?'DESIGN THAT MOVES BUSINESS':'MAKE YOUR NEXT MOVE';
  return <AbsoluteFill style={{background:'#10101a',color:'#fff',fontFamily:'Arial',padding:70,justifyContent:'space-between',overflow:'hidden'}}>
    <AbsoluteFill style={{background:'linear-gradient(135deg,#f34d76 0%,#7d4dff 45%,#15c5bd 100%)',opacity:.92}}/>
    <div style={{position:'absolute',width:560,height:560,borderRadius:'50%',background:'#ffdf57',filter:'blur(1px)',right:-250,top:100,transform:'translateY('+Math.sin(frame/24)*45+'px)',opacity:.85}}/>
    <div style={{position:'absolute',width:330,height:330,borderRadius:'50%',background:'#fa5bb6',left:-170,bottom:180,transform:'translateY('+Math.cos(frame/20)*40+'px)',opacity:.85}}/>
    <div style={{zIndex:2,display:'flex',justifyContent:'space-between',fontWeight:800,letterSpacing:5,fontSize:24}}><span>NOVYRA.</span><span style={{fontSize:13}}>DIGITAL STUDIO</span></div>
    <div style={{zIndex:2,transform:'scale('+pop+')',transformOrigin:'left center'}}>
      <div style={{fontSize:18,fontWeight:800,letterSpacing:4,marginBottom:24}}>YOUR BUSINESS. YOUR MOMENT.</div>
      <div style={{fontSize:82,fontWeight:900,lineHeight:.98,letterSpacing:-4,maxWidth:900,textTransform:'uppercase',textShadow:'0 12px 35px #0003'}}>{title}</div>
      <div style={{fontSize:28,fontWeight:600,maxWidth:780,lineHeight:1.35,marginTop:38}}>{scene===0?subheadline:scene===1?'Stand out online with a website made to move people.':'Thoughtful design turns attention into action.'}</div>
      <div style={{display:'inline-flex',marginTop:50,background:'#11111a',color:'#fff',padding:'17px 26px',borderRadius:4,fontSize:16,fontWeight:800,letterSpacing:2}}>LET'S BUILD YOUR WEBSITE ↗</div>
    </div>
    <div style={{zIndex:2,display:'flex',justifyContent:'space-between',fontSize:15,fontWeight:800,letterSpacing:3}}><span>{brand}</span><span>01 / 03</span></div>
    <div style={{position:'absolute',height:8,width:(frame%450)/450*100+'%',bottom:0,left:0,background:'#fff'}}/>
  </AbsoluteFill>;
};

const DeviceScene=({frame,headline,subheadline,scene,brand})=>{
  const lift=interpolate(frame%450,[0,40],[70,0],clamp);
  const tilt=Math.sin(frame/75)*2.2;
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 35%,#31434a 0%,#11191d 42%,#080a0c 100%)',color:'#fff',fontFamily:'Arial',padding:70,justifyContent:'space-between',overflow:'hidden'}}>
    <div style={{zIndex:2,display:'flex',justifyContent:'space-between',alignItems:'center'}}><span style={{fontSize:29,letterSpacing:6,color:'#e0c995',fontWeight:800}}>N.</span><span style={{fontSize:14,letterSpacing:3,color:'#a9c1c4'}}>DIGITAL EXPERIENCES</span></div>
    <div style={{zIndex:2,display:'flex',alignItems:'center',justifyContent:'center',gap:25,transform:'translateY('+lift+'px) rotate('+tilt+'deg)'}}>
      <div style={{width:470,height:620,borderRadius:28,border:'2px solid #82999a',background:'linear-gradient(145deg,#202a2d,#090d10)',padding:18,boxShadow:'0 40px 90px #0009'}}>
        <div style={{height:15,display:'flex',justifyContent:'center'}}><div style={{width:80,height:6,borderRadius:9,background:'#52676a'}}/></div>
        <div style={{height:550,borderRadius:14,background:'linear-gradient(145deg,#d9d0bd,#7e8c87)',padding:28,color:'#142023',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
          <div style={{display:'flex',justifyContent:'space-between',fontSize:17,fontWeight:900,letterSpacing:3}}><span>YOUR BRAND</span><span>☰</span></div>
          <div><div style={{fontSize:45,fontWeight:900,lineHeight:1.02,letterSpacing:-2}}>{scene===0?'A BETTER WEBSITE':scene===1?'MADE TO STAND OUT':'BUILT FOR YOUR GROWTH'}</div><div style={{fontSize:15,lineHeight:1.4,marginTop:18,maxWidth:280}}>{scene===0?subheadline:'A beautiful online experience for modern businesses.'}</div><div style={{marginTop:23,background:'#172326',color:'#fff',padding:'14px 18px',width:160,fontSize:11,letterSpacing:2}}>DISCOVER MORE ↗</div></div>
          <div style={{display:'flex',justifyContent:'space-between',fontSize:11,fontWeight:800,letterSpacing:2}}><span>DESIGN / DIGITAL</span><span>01—03</span></div>
        </div>
      </div>
      <div style={{width:200,height:410,borderRadius:27,border:'2px solid #8ba0a0',background:'#0a1012',padding:10,boxShadow:'0 30px 60px #0009',transform:'translateY(90px)'}}>
        <div style={{height:390,borderRadius:18,background:'linear-gradient(160deg,#d9d0bd,#899b96)',padding:15,color:'#142023',display:'flex',flexDirection:'column',justifyContent:'space-between'}}><span style={{fontSize:10,fontWeight:900}}>YOUR BRAND</span><div style={{fontSize:26,fontWeight:900,lineHeight:1.02}}>A BETTER<br/>FIRST LOOK.</div><div style={{fontSize:9,background:'#172326',color:'#fff',padding:9,textAlign:'center'}}>CONTACT US ↗</div></div>
      </div>
    </div>
    <div style={{zIndex:2,display:'flex',justifyContent:'space-between',alignItems:'end',borderTop:'1px solid #6f8988',paddingTop:25}}><div><div style={{fontSize:17,letterSpacing:4,color:'#d8c28f',marginBottom:12}}>BUILT AROUND YOUR BUSINESS</div><div style={{fontSize:38,fontWeight:900,maxWidth:730,lineHeight:1.08}}>{headline}</div></div><span style={{fontSize:13,letterSpacing:2,color:'#c8d4d0'}}>{brand}</span></div>
  </AbsoluteFill>;
};

export const Reel=({headline='Your website is your first impression.',subheadline='Make it clear. Make it memorable. Make customers trust your business.',brand='NOVYRA DIGITAL STUDIO',theme='luxury',audioSrc='',durationSeconds=45})=>{
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const scene=Math.min(2,Math.floor(frame/(fps*durationSeconds/3)));
  const localFrame=frame-scene*(fps*durationSeconds/3);
  return <AbsoluteFill style={{background:'#08090b'}}>
    {theme==='kinetic'?<KineticScene frame={frame} headline={headline} subheadline={subheadline} scene={scene} brand={brand}/>:theme==='device'?<DeviceScene frame={frame} headline={headline} subheadline={subheadline} scene={scene} brand={brand}/>:<LuxuryScene frame={localFrame} headline={headline} subheadline={subheadline} scene={scene} brand={brand}/>}
    {audioSrc?<Audio src={audioSrc} volume={0.94}/>:null}
  </AbsoluteFill>;
};
