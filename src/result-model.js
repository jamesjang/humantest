import {routePath} from './seo.js';
export const FREQS=[1000,4000,6000,8000,10000,12000,13000,14000,15000,16000,17000,18000,19000,20000];
export const LEVELS=[-24,-30,-36,-42,-48,-54,-60,-66];
export const RESULT_TESTS={
 color:{name:'Color Vision',accent:'#82d9ba',label:'Correct shades'},
 hearing:{name:'Hearing Age',accent:'#a9b9ff',label:'Highest confirmed pitch'},
 sensitivity:{name:'Sound Sensitivity',accent:'#a9b9ff',label:'Quietest detected signal'},
 reaction:{name:'Reaction Time',accent:'#ffd18b',label:'Median reaction time'},
 memory:{name:'Visual Memory',accent:'#e1b1fa',label:'Perfect patterns'},
 time:{name:'Time Perception',accent:'#e1b1fa',label:'Timing accuracy'},
 peripheral:{name:'Peripheral Vision',accent:'#82d9ba',label:'Correct locations'}
};
const round=n=>Math.round(Math.max(0,Math.min(100,n)));
const int=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
const channels={both:'Both ears',left:'Left ear',right:'Right ear'};
export function makeResultSnapshot(id,r){
 if(!Object.hasOwn(RESULT_TESTS,id)||!r||!int(r.score,0,100))return null;
 const {value:v,score}=r;
 let display,detail='',expected,extra='-';
 if(id==='color'&&int(v,0,15)){display=v+'/15';expected=round(v/15*100);}
 if(id==='memory'&&int(v,0,10)){display=v+'/10';expected=v*10;}
 if(id==='reaction'&&int(v,0,999999)){display=v.toLocaleString('en-US')+' ms';expected=round(100-(v-150)/5);}
 if(id==='time'&&int(v,0,100)){display=v+'%';expected=v;}
 if(id==='peripheral'&&int(v,0,42)&&int(r.falseSelections,0,42)&&r.dotTotal===42){display=v+'/42 dots';detail=r.falseSelections+' false selections';extra=String(r.falseSelections);expected=round((v-r.falseSelections)/42*100);}
 if(id==='hearing'||id==='sensitivity'){
  const levels=id==='hearing'?FREQS:LEVELS,idx=levels.indexOf(v);
  if((v===null||idx!==-1)&&Object.hasOwn(channels,r.group)){
   display=v===null?'Not detected':v.toLocaleString('en-US')+' '+(id==='hearing'?'Hz':'dBFS');detail=channels[r.group];extra=r.group;expected=round((idx+1)/levels.length*100);
  }
 }
 if(display===undefined||expected!==score)return null;
 return {id,score,value:v,display,detail,extra,...RESULT_TESTS[id]};
}
export function encodeResult(s){return ['v1',s.id,s.score,s.value===null?'n':s.value,s.extra].join('.');}
export function decodeResult(token){
 if(typeof token!=='string'||token.length>100||!/^v1\.[a-z]+\.\d{1,3}\.(?:n|-?\d{1,6})\.(?:-|both|left|right|\d{1,2})$/.test(token))return null;
 const [,id,score,value,extra]=token.split('.');
 const s=makeResultSnapshot(id,{score:Number(score),value:value==='n'?null:Number(value),group:extra,dotTotal:42,falseSelections:extra==='-'?NaN:Number(extra)});
 return s&&encodeResult(s)===token?s:null;
}
export function resultLink(s,origin){const u=new URL(routePath('sharedResult'),origin);u.hash=encodeResult(s);return u.href;}
