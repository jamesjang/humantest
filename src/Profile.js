import React from 'react';
import {ABILITIES,profileFromBests,decodeProfile,axisPoint,profileLink} from './profile-model.js';
import {routePath} from './seo.js';
const h=React.createElement;
const MINT='#82d9ba',INK='#edf2fb',MUTED='#a2b0c5',LINE='#34445a';
function chartPoints(values,cx,cy,r){return values.map((v,i)=>axisPoint(i,v,cx,cy,r).join(',')).join(' ');}
export function Radar({profile}){
 const cx=180,cy=150,r=93;
 return h('svg',{className:'profile-radar',viewBox:'0 0 360 300',role:'img','aria-label':'Six game scores: '+profile.rows.map(x=>x.label+' '+(x.score??'untested')).join(', ')},
 ...[25,50,75,100].map(v=>h('polygon',{key:v,points:chartPoints(Array(6).fill(v),cx,cy,r),fill:'none',stroke:LINE,strokeWidth:1})),
 ...profile.rows.map((x,i)=>{const [px,py]=axisPoint(i,100,cx,cy,r);return h('line',{key:x.id,x1:cx,y1:cy,x2:px,y2:py,stroke:profile.partial&&x.score!=null?x.color:LINE,strokeWidth:profile.partial&&x.score!=null?4:1,strokeDasharray:x.score==null?'4 5':profile.partial?(r*x.score/100)+' 200':undefined});}),
 !profile.partial&&h('polygon',{points:chartPoints(profile.scores,cx,cy,r),fill:MINT,fillOpacity:.20,stroke:MINT,strokeWidth:2.5,strokeLinejoin:'round'}),
 ...profile.rows.map((x,i)=>{if(x.score==null)return null;const [px,py]=axisPoint(i,x.score,cx,cy,r);return h('circle',{key:x.id,cx:px,cy:py,r:3.6,fill:x.color,stroke:'#101725',strokeWidth:1});}),
 ...profile.rows.map((x,i)=>{const [px,py]=axisPoint(i,100,cx,cy,124);return h('text',{key:x.id,x:px,y:py,textAnchor:'middle',fill:INK,fontSize:11,fontWeight:600},h('tspan',{x:px,dy:-2},x.short),h('tspan',{x:px,dy:15,fill:x.color,fontSize:12},String(x.score??'—')));}));
}
function roundBox(ctx,x,y,w,h,r,fill,stroke){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}}
export function renderProfileCanvas(profile,format='portrait',site='HumanTest'){
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=format==='story'?1920:1350;
 const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas unavailable');
 const H=canvas.height,story=format==='story',offset=story?245:0,headerY=story?230:99,footerY=story?H-295:H-124;
 ctx.fillStyle='#101725';ctx.fillRect(0,0,1080,H);
 const glow=ctx.createRadialGradient(540,420+offset,40,540,420+offset,720);glow.addColorStop(0,'#203b3c');glow.addColorStop(1,'#101725');ctx.fillStyle=glow;ctx.fillRect(0,0,1080,H);
 roundBox(ctx,37,37,1006,H-74,38,null,'#34465a');
 const text=(str,x,y,size=28,color=INK,weight=600,align='left')=>{ctx.font=weight+' '+size+'px system-ui, -apple-system, sans-serif';ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(str,x,y);};
 ctx.strokeStyle=MINT;ctx.lineWidth=5;ctx.lineCap='round';for(let j=0;j<4;j++){const a=j*Math.PI/4;ctx.beginPath();ctx.moveTo(99+Math.cos(a)*23,headerY+Math.sin(a)*23);ctx.lineTo(99-Math.cos(a)*23,headerY-Math.sin(a)*23);ctx.stroke();}
 text('HumanTest',143,headerY,36,INK,800);text('HUMAN PROFILE',994,headerY,23,MUTED,700,'right');
 text('OVERALL GAME SCORE',540,185+offset,25,MUTED,750,'center');
 ctx.font='800 130px system-ui, -apple-system, sans-serif';const scoreWidth=ctx.measureText(String(profile.overall)).width;ctx.font='650 36px system-ui, -apple-system, sans-serif';const suffixWidth=ctx.measureText('/100').width;const scoreStart=540-(scoreWidth+18+suffixWidth)/2;text(String(profile.overall),scoreStart,278+offset,130,MINT,800);text('/100',scoreStart+scoreWidth+18,306+offset,36,MUTED,650);
 text(profile.title,540,382+offset,52,INK,750,'center');
 const cx=540,cy=730+offset,r=202;
 function poly(values,fill,stroke,width){ctx.beginPath();values.forEach((v,i)=>{const [x,y]=axisPoint(i,v,cx,cy,r);i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}
 for(const v of [25,50,75,100])poly(Array(6).fill(v),null,LINE,2);
 profile.rows.forEach((x,i)=>{const [px,py]=axisPoint(i,100,cx,cy,r);ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(px,py);ctx.strokeStyle=LINE;ctx.lineWidth=2;ctx.stroke();});
 poly(profile.scores,'#82d9ba33',MINT,5);
 profile.rows.forEach((x,i)=>{const [px,py]=axisPoint(i,x.score,cx,cy,r);ctx.beginPath();ctx.arc(px,py,7,0,2*Math.PI);ctx.fillStyle=x.color;ctx.fill();const [lx,ly]=axisPoint(i,100,cx,cy,252);text(x.short,lx,ly-14,27,INK,650,'center');text(String(x.score),lx,ly+21,30,x.color,750,'center');});
 const top=profile.top.length===6?'All scores tied':profile.top.length>1?profile.top.length+' tests tied':profile.top[0].label;
 const low=profile.bottom.length===6?'All scores tied':profile.bottom.length>1?profile.bottom.length+' tests tied':profile.bottom[0].label;
 roundBox(ctx,78,1035+offset,450,112,20,'#1c2a3e',LINE);roundBox(ctx,552,1035+offset,450,112,20,'#1c2a3e',LINE);
 text('HIGHEST GAME SCORE',102,1067+offset,18,MUTED,700);text(top,102,1110+offset,26,MINT,700);
 text('LOWEST GAME SCORE',576,1067+offset,18,MUTED,700);text(low,576,1110+offset,26,INK,700);
 text('How human are you?',540,footerY,36,INK,750,'center');text(site,540,footerY+41,24,MINT,600,'center');text('Recreational scores • Not a medical or personality assessment',540,footerY+71,16,MUTED,500,'center');
 return canvas;
}
const origin=()=>typeof window==='undefined'?'https://humantest.io':location.origin;
class Sharing extends React.Component{
 state={format:'portrait',url:'',status:'',ready:false};
 componentDidMount(){this.prepare();}
 componentDidUpdate(prev,old){if(prev.profile.scores.join('.')!==this.props.profile.scores.join('.')||old.format!==this.state.format)this.prepare();}
 componentWillUnmount(){this.closed=true;this.generation=(this.generation||0)+1;}
 prepare=()=>{const generation=this.generation=(this.generation||0)+1;this.file=null;this.setState({ready:false,status:'',url:''});try{const site=location.hostname==='localhost'||location.hostname==='127.0.0.1'?'HumanTest · Local preview':location.hostname;const canvas=renderProfileCanvas(this.props.profile,this.state.format,site);const url=canvas.toDataURL('image/png');this.setState({url});canvas.toBlob(blob=>{if(this.closed||generation!==this.generation)return;if(blob&&typeof File==='function')this.file=new File([blob],'humantest-profile.png',{type:'image/png'});this.setState({ready:true});},'image/png');}catch{this.setState({ready:true,status:'Image export is unavailable in this browser. You can still share the profile link.'});}};
 share=async()=>{const p=this.props.profile;const data={title:'My HumanTest profile',text:(this.props.shared?'HumanTest profile: ':'I scored ')+p.overall+'/100 on HumanTest — '+p.title+'. Can you beat this score?',url:profileLink(p,origin())};try{if(navigator.share){if(this.file&&navigator.canShare?.({files:[this.file]}))await navigator.share({...data,files:[this.file]});else await navigator.share(data);}else this.setState({status:'Use Save image or Copy profile link to share.'});}catch(e){if(e.name!=='AbortError')this.setState({status:'Sharing failed. Save the image or copy the link instead.'});}};
 copy=async()=>{const link=profileLink(this.props.profile,origin());try{await navigator.clipboard.writeText(link);this.setState({status:'Profile link copied.'});}catch{this.linkInput?.select();this.setState({status:'Select and copy the link below.'});}};
 render(){const {format,url,status,ready}=this.state;return h('section',{className:'share-panel'},h('h2',null,'Share your Human Profile'),h('p',null,'Challenge friends with a scorecard or a read-only profile link.'),h('div',{className:'profile-format'},...['portrait','story'].map(f=>h('button',{key:f,type:'button',className:'btn '+(f===format?'':'secondary'),'aria-pressed':format===f,onClick:()=>this.setState({format:f})},f==='portrait'?'Post · 4:5':'Story · 9:16'))),url?h('img',{className:'share-preview',src:url,alt:'Your '+format+' HumanTest scorecard'}):h('p',null,'Preparing scorecard…'),h('div',{className:'profile-actions'},h('button',{className:'btn',onClick:this.share,disabled:!ready},'Share profile'),url&&h('a',{className:'btn secondary',href:url,download:'humantest-profile-'+format+'.png'},'Save PNG'),h('button',{className:'btn secondary',onClick:this.copy},'Copy profile link')),h('label',{className:'profile-link-label'},'Shareable link',h('input',{ref:n=>this.linkInput=n,value:profileLink(this.props.profile,origin()),readOnly:true,onFocus:e=>e.target.select()})),h('p',{className:'notice'},'Only the six game scores are encoded in the link. Anyone with it can view them; no name, account or raw test history is included. Links are not verified records.'),h('p',{role:'status',className:'profile-status'},status));}
}
export function ProfilePage({bests,onGo,sharedToken}){
 const shared=sharedToken?decodeProfile(sharedToken):null,p=shared||profileFromBests(bests),completed=bests.filter(Boolean).length;
 if(sharedToken&&!shared)return h('section',{className:'page-heading'},h('h1',null,'Profile link unavailable'),h('p',null,'This link is invalid or uses an unsupported scoring version.'),h('button',{className:'btn',onClick:()=>onGo('home')},'Explore tests'));
 if(!p){
  const rows=ABILITIES.map((a,i)=>({...a,score:bests[i]?.score??null,display:bests[i]?.display}));
  const finished=rows.filter(x=>x.score!=null),next=rows.find(x=>x.score==null);
  const best=Math.max(...finished.map(x=>x.score)),leaders=finished.filter(x=>x.score===best);
  return h('section',{className:'profile-page'},
   h('div',{className:'page-heading'},h('h1',null,'Your Human Profile'),h('p',null,completed?'Your personal bests so far. Each new test fills in another part of the chart.':'Start with any test to see your first score on the chart.')),
   h('div',{className:'profile-layout'},
    h('section',{className:'profile-hero'},
     h('span',{className:'eyebrow'},completed?'BEST GAME SCORE SO FAR':'TESTS COMPLETED'),
     h('div',{className:'profile-overall'},completed?best:0,h('small',null,completed?'/100':'/6')),
     h('h2',null,completed?leaders.map(x=>x.short).join(' · '):'Ready to start?'),
     h(Radar,{profile:{rows,partial:true}}),
     h('p',{className:'notice'},'Dashes mark untested abilities. Complete all six to reveal your title, overall score and shareable profile.')),
    h('div',{className:'profile-locked'},
     h('strong',null,completed+'/6 completed'),
     h('div',{className:'progress'},h('div',{style:{width:(completed/6*100)+'%'}})),
     h('button',{className:'btn',onClick:()=>onGo(next.id)},(completed?'Next up · ':'Start · ')+next.label+' →'),
     ...rows.map(a=>h('a',{key:a.id,href:routePath(a.id),className:'profile-unlock-row',onClick:e=>{e.preventDefault();onGo(a.id);}},
      h('span',null,a.label,a.display&&h('small',{style:{display:'block',color:MUTED}},a.display)),
      h('strong',{style:{color:a.score==null?MUTED:a.color}},a.score==null?'Start →':a.score+'/100'))))));
 }
 const top=p.top.map(a=>a.label).join(', '),bottom=p.bottom.map(a=>a.label).join(', ');
 return h('section',{className:'profile-page'},h('div',{className:'page-heading'},h('h1',null,shared?'Shared Human Profile':'Your Human Profile'),h('p',null,shared?(sharedToken.startsWith('v1.')?'Older profile recalculated using the six current tests.':'A score snapshot shared by a HumanTest player.'):'Based on your six saved personal bests.')),h('div',{className:'profile-layout'},h('div',{className:'profile-main'},h('section',{className:'profile-hero'},h('div',{className:'eyebrow'},'OVERALL GAME SCORE'),h('div',{className:'profile-overall'},p.overall,h('small',null,'/100')),h('h2',null,p.title),h(Radar,{profile:p}),h('p',{className:'notice'},'Game-defined title and equal-weight score, not a population ranking or personality assessment.')),h('div',{className:'profile-high-low'},h('article',null,h('span',null,'Highest game score'),h('strong',null,p.highest),h('p',null,top)),h('article',null,h('span',null,'Lowest game score'),h('strong',null,p.lowest),h('p',null,bottom))),h('section',{className:'profile-breakdown'},h('h2',null,'Your score breakdown'),...p.rows.map((x,i)=>h('div',{className:'profile-ability',key:x.id},h('div',null,h('span',null,x.label),h('strong',null,x.score+'/100')),h('div',{className:'profile-track'},h('i',{style:{width:x.score+'%',background:x.color}})),!shared&&bests[i]&&h('small',null,bests[i].display))),h('p',{className:'notice'},'The tests use different scoring rules; higher or lower scores reflect performance within each game, not a comparison of biological abilities.')),h('button',{className:'btn',onClick:()=>onGo(shared?'home':'dashboard')},shared?'Create your own profile':'Back to dashboard')),h(Sharing,{profile:p,shared:!!shared})));
}
