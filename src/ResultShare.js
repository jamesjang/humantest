import React from 'react';
import {makeResultSnapshot,decodeResult,resultLink,encodeResult} from './result-model.js';
import {routePath} from './seo.js';
const h=React.createElement;
const origin=()=>typeof window==='undefined'?'https://humantest.io':location.origin;
const background='#101725',ink='#edf2fb',muted='#a2b0c5';
export function renderResultCanvas(s){
 const c=document.createElement('canvas');c.width=1080;c.height=1350;
 const ctx=c.getContext('2d');if(!ctx)throw Error('Canvas unavailable');
 ctx.fillStyle=background;ctx.fillRect(0,0,1080,1350);
 const glow=ctx.createRadialGradient(540,480,40,540,480,620);glow.addColorStop(0,s.accent+'38');glow.addColorStop(1,background);ctx.fillStyle=glow;ctx.fillRect(0,0,1080,1350);
 const text=(value,x,y,size,color=ink,weight=600,align='center')=>{ctx.font=weight+' '+size+'px system-ui,-apple-system,sans-serif';ctx.fillStyle=color;ctx.textBaseline='middle';ctx.textAlign=align;ctx.fillText(value,x,y,900);};
 ctx.strokeStyle='#34465a';ctx.lineWidth=2;ctx.strokeRect(38,38,1004,1274);
 ctx.strokeStyle=s.accent;ctx.lineWidth=5;ctx.lineCap='round';for(let j=0;j<4;j++){const a=j*Math.PI/4;ctx.beginPath();ctx.moveTo(105+Math.cos(a)*23,105+Math.sin(a)*23);ctx.lineTo(105-Math.cos(a)*23,105-Math.sin(a)*23);ctx.stroke();}
 text('HumanTest',148,105,36,ink,800,'left');text('SCORECARD',980,105,23,muted,700,'right');
 text(s.name,540,240,64,ink,800);
 text(s.label.toUpperCase(),540,329,23,muted,700);
 text(s.display,540,419,95,s.accent,800);
 if(s.detail)text(s.detail,540,501,30,muted,600);
 const radius=190,cy=780;ctx.lineWidth=22;ctx.strokeStyle='#34465a';ctx.beginPath();ctx.arc(540,cy,radius,0,Math.PI*2);ctx.stroke();
 if(s.score>0){ctx.strokeStyle=s.accent;ctx.beginPath();ctx.arc(540,cy,radius,-Math.PI/2,-Math.PI/2+2*Math.PI*s.score/100);ctx.stroke();}
 text(String(s.score),540,cy-20,121,ink,800);text('GAME SCORE / 100',540,cy+88,26,muted,700);
 text('Can you beat this score?',540,1090,49,ink,800);
 text(location.hostname==='localhost'||location.hostname==='127.0.0.1'?'HumanTest':location.hostname,540,1156,28,s.accent,700);
 text('Recreational game • Not a verified or medical result',540,1249,22,muted,500);
 return c;
}
class ShareActions extends React.Component{
 state={url:'',ready:false,status:''};
 componentDidMount(){this.prepare();}
 componentDidUpdate(prev){if(encodeResult(prev.snapshot)!==encodeResult(this.props.snapshot))this.prepare();}
 componentWillUnmount(){this.generation=(this.generation||0)+1;}
 prepare=()=>{const generation=this.generation=(this.generation||0)+1;this.file=null;this.setState({url:'',ready:false,status:''});try{const c=renderResultCanvas(this.props.snapshot);this.setState({url:c.toDataURL('image/png')});c.toBlob(blob=>{if(generation!==this.generation)return;if(blob&&typeof File==='function')this.file=new File([blob],'humantest-'+this.props.snapshot.id+'.png',{type:'image/png'});this.setState({ready:true});},'image/png');}catch{this.setState({ready:true,status:'Image export is unavailable; you can still copy the link.'});}};
 copy=async()=>{const link=resultLink(this.props.snapshot,origin());try{await navigator.clipboard.writeText(link);this.setState({status:'Result link copied.'});}catch{this.input?.focus();this.input?.select();this.setState({status:'Select and copy the link shown below.'});}};
 share=async()=>{const s=this.props.snapshot,data={title:'HumanTest · '+s.name,text:s.name+': '+s.display+' ('+s.score+'/100 game score). Can you beat this score?',url:resultLink(s,origin())};try{if(navigator.share){if(this.file&&navigator.canShare?.({files:[this.file]}))await navigator.share({...data,files:[this.file]});else await navigator.share(data);}else await this.copy();}catch(e){if(e.name!=='AbortError')this.setState({status:'Sharing failed. Copy the link or save the image instead.'});}};
 render(){const s=this.props.snapshot,{url,ready,status}=this.state;return h('section',{className:'share-panel result-share'},h('h3',null,'Share this result'),h('p',null,'Challenge a friend to beat this score.'),h('div',{className:'profile-actions'},h('button',{className:'btn',onClick:this.share,disabled:!ready},'Share result'),h('button',{className:'btn secondary',onClick:this.copy},'Copy link'),url&&h('a',{className:'btn secondary',href:url,download:'humantest-'+s.id+'.png'},'Save PNG')),url&&h('details',{className:'result-preview'},h('summary',null,'Preview share card'),h('img',{className:'share-preview',src:url,alt:s.name+' scorecard: '+s.display+', '+s.score+' out of 100'})),h('label',{className:'profile-link-label'},'Shareable link',h('input',{ref:n=>this.input=n,value:resultLink(s,origin()),readOnly:true,onFocus:e=>e.target.select()})),h('p',{className:'notice'},'The link contains only this game’s score, raw result and relevant channel or accuracy detail. Anyone with the link can read it. Results are not verified.'),h('p',{role:'status',className:'profile-status'},status));}
}
export function ResultSharing({test,result}){const snapshot=makeResultSnapshot(test.id,result);return snapshot?h(ShareActions,{snapshot}):null;}
export function SharedResultPage({token,onGo}){
 const s=decodeResult(token);
 if(!s)return h('section',{className:'page-heading'},h('h1',null,'Shared result unavailable'),h('p',null,'This link is missing a result or uses an unsupported version.'),h('button',{className:'btn',onClick:()=>onGo('home')},'Explore tests'));
 return h('section',{className:'shared-result-page',style:{'--accent':s.accent}},h('div',{className:'page-heading'},h('h1',null,s.name+' Result'),h('p',null,'A score shared by a HumanTest player.')),h('div',{className:'shared-result-layout'},h('section',{className:'profile-hero single-score'},h('span',{className:'eyebrow'},s.label),h('h2',{className:'shared-raw'},s.display),s.detail&&h('p',null,s.detail),h('div',{className:'score-ring',style:{'--score':s.score+'%'}},h('div',null,h('strong',null,s.score),h('span',null,'GAME SCORE / 100'))),h('p',{className:'notice'},'Recreational game score, not a population ranking or medical assessment.'),h('a',{className:'btn',href:routePath(s.id),onClick:e=>{e.preventDefault();onGo(s.id);}},'Beat this score →'),h('a',{className:'btn secondary',href:routePath('home'),onClick:e=>{e.preventDefault();onGo('home');}},'Explore all tests')),h(ShareActions,{snapshot:s})));
}
