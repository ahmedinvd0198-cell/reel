import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
const GOLD='#d7b879';
export const Reel = ({headline='Your website should win customers.',subheadline='A premium website makes your business easier to trust.',brand='NOVYRA DIGITAL STUDIO'}) => {
 const frame=useCurrentFrame(); const {fps}=useVideoConfig();
 const opacity=interpolate(frame,[0,18],[0,1],{extrapolateRight:'clamp'});
 const rise=interpolate(frame,[0,22],[42,0],{extrapolateRight:'clamp'});
 const scene=Math.floor(frame/(fps*5))%3;
 const captions=[headline,'Make every first impression count.','Turn more visitors into enquiries.'];
 const subs=[subheadline,'Modern design. Clear message. Strong trust.','Built around your customers and your business.'];
 return <AbsoluteFill style={{background:'#080808',color:'#fff',fontFamily:'Arial',padding:70,justifyContent:'space-between',overflow:'hidden'}}>
  <AbsoluteFill style={{background:'radial-gradient(ellipse at 75% 35%, #3c2c17 0%, #17120c 24%, #080808 62%)',opacity:.9}}/>
  <div style={{position:'absolute',width:560,height:560,border:'1px solid #6b542f',borderRadius:'50%',right:-260,top:180,transform:`rotate(${frame*.25}deg)`,opacity:.35}}/>
  <div style={{zIndex:1,display:'flex',justifyContent:'space-between',alignItems:'center'}}><span style={{fontSize:24,letterSpacing:8,color:GOLD,fontWeight:700}}>N.</span><span style={{fontSize:14,letterSpacing:4,color:'#b9a47b'}}>WEBSITE DESIGN</span></div>
  <div style={{zIndex:1,opacity,transform:`translateY(${rise}px)`}}><div style={{fontSize:17,letterSpacing:5,color:GOLD,marginBottom:28}}>GROW YOUR DIGITAL PRESENCE</div><div style={{fontSize:72,fontWeight:800,lineHeight:1.05,maxWidth:900}}>{captions[scene]}</div><div style={{fontSize:27,color:'#c8c0b4',marginTop:30,maxWidth:760,lineHeight:1.4}}>{subs[scene]}</div>
   <div style={{marginTop:55,width:260,height:5,background:'#403522',borderRadius:5}}><div style={{height:5,width:`${Math.min(100,(frame/(fps*15))*100)}%`,background:GOLD,borderRadius:5}}/></div>
  </div>
  <div style={{zIndex:1,borderTop:'1px solid #51432d',paddingTop:24,display:'flex',justifyContent:'space-between',fontSize:16,letterSpacing:3,color:GOLD}}><span>{brand}</span><span>LET'S BUILD</span></div>
 </AbsoluteFill>;
};
