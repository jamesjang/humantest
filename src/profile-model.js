export const ABILITIES=[
 {id:'color',label:'Color vision',short:'Color',title:'The Chromatic',color:'#82d9ba'},
 {id:'hearing',label:'Hearing frequency',short:'Hearing',title:'The Listener',color:'#a9b9ff'},
 {id:'sensitivity',label:'Sound sensitivity',short:'Sensitivity',title:'The Listener',color:'#a9b9ff'},
 {id:'reaction',label:'Reaction time',short:'Reflexes',title:'The Reactor',color:'#ffd18b'},
 {id:'memory',label:'Visual memory',short:'Memory',title:'The Strategist',color:'#e1b1fa'},
 {id:'time',label:'Time perception',short:'Timing',title:'The Timekeeper',color:'#e1b1fa'},
 {id:'peripheral',label:'Peripheral attention',short:'Awareness',title:'The Observer',color:'#82d9ba'}
];
export function makeProfile(scores){
 if(!Array.isArray(scores)||scores.length!==7||Array.from(scores).some(x=>!Number.isInteger(x)||x<0||x>100))return null;
 const rows=ABILITIES.map((a,i)=>({...a,score:scores[i]}));
 const ranked=[...rows].sort((a,b)=>b.score-a.score);
 const highest=ranked[0].score,lowest=ranked[6].score;
 const tiedTop=ranked.filter(x=>x.score===highest),tiedBottom=ranked.filter(x=>x.score===lowest);
 const title=highest-lowest<=8||new Set(tiedTop.map(x=>x.title)).size>1?'The All-Rounder':ranked[0].title;
 return {scores:[...scores],rows,overall:Math.round(scores.reduce((a,b)=>a+b,0)/7),title,highest,lowest,top:tiedTop,bottom:tiedBottom};
}
export function profileFromBests(bests){return makeProfile(bests.map(b=>b?.score));}
export const encodeProfile=p=>'v1.'+p.scores.join('.');
export function decodeProfile(token){if(typeof token!=='string'||!/^v1\.(?:\d{1,3}\.){6}\d{1,3}$/.test(token))return null;return makeProfile(token.split('.').slice(1).map(Number));}
export const axisPoint=(i,value,cx,cy,r)=>[cx+Math.sin(i*2*Math.PI/7)*r*value/100,cy-Math.cos(i*2*Math.PI/7)*r*value/100];
export function profileLink(profile,origin){const u=new URL('/human-profile/',origin);u.hash=encodeProfile(profile);return u.href;}
