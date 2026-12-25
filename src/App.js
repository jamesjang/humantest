import {AnalyticsChoice,trackPage,completed,beginLogin,signedIn} from './analytics.js';
import {Leaderboard,HomeRanks} from './Leaderboard.js';
import {AdSlot} from './AdSlot.js';
import {cloud,loadScores,saveScore,importScores} from './cloud.js';
import React from 'react';
import {ProfilePage} from './Profile.js';
import {ResultSharing,SharedResultPage} from './ResultShare.js';
import {FREQS,makeResultSnapshot,resultLink} from './result-model.js';
import {pages,routePath,routeForPath,updateMetadata} from './seo.js';
const dictionary=Object.fromEntries(`Tests|테스트
Dashboard|대시보드
Profile|프로필
Leaderboard|순위표
About|소개
How human|당신의 능력은
are you?|어느 정도일까요?
Welcome back|다시 오셨군요
THE TESTS|테스트
Discover your abilities|나의 능력을 알아보세요
06 challenges|6가지 도전
Color Vision|색각
Hearing Age|청력
Reaction Time|반응 속도
Visual Memory|시각 기억력
Time Perception|시간 감각
Peripheral Vision|주변 시야
VISION|시각
HEARING|청각
REFLEX|반사 신경
COGNITION|인지
Find the one shade that doesn’t belong. Can you reach level 15?|다른 색상의 타일을 찾아보세요. 15단계까지 도전할 수 있나요?
Discover the highest pitch you can hear, from 1 to 20 kHz.|1~20kHz 중 들을 수 있는 가장 높은 주파수를 확인하세요.
Tap as quickly as possible when the signal turns green.|신호가 초록색으로 바뀌면 최대한 빠르게 누르세요.
Memorize the highlighted squares and recreate the pattern.|빛나는 타일을 기억하고 같은 패턴을 만들어 보세요.
Feel the passage of time without looking at a clock.|시계를 보지 않고 시간의 흐름을 느껴 보세요.
Track multiple brief flashes while keeping your eyes centered.|중앙을 응시하며 순간적으로 나타나는 점들을 찾아보세요.
Continue with Google|Google로 로그인
Sign out|로그아웃
Play as guest|게스트로 시작
Continue testing|테스트 계속하기
Start testing|테스트 시작
Your dashboard|나의 대시보드
Completed|완료
Strongest test|가장 뛰어난 능력
Best score|최고 점수
Overall|종합
Make it personal.|나만의 기록을 만들어 보세요.
Sign up or log in with Google to save scores across devices and share your Human Profile. New signed-in scores rank publicly under a nickname.|Google로 로그인하여 여러 기기에서 기록을 저장하고 프로필을 공유하세요. 로그인 후 새 기록의 최고 점수는 닉네임으로 공개됩니다.
Ready to begin?|준비되셨나요?
Start test |테스트 시작 
Correct|정답
Missed|오답
Accuracy|정확도
Elapsed time|소요 시간
Find the different shade|다른 색상을 찾으세요
Choose one tile.|타일 하나를 선택하세요.
Both ears|양쪽 귀
Left ear|왼쪽 귀
Right ear|오른쪽 귀
Choose a channel|측정할 귀 선택
Use headphones in a quiet room. Start at low, comfortable volume; do not turn it up to chase faint or high pitches. Stop if uncomfortable.|조용한 곳에서 헤드폰을 사용하세요. 낮고 편안한 음량으로 시작하고 희미하거나 높은 소리를 듣기 위해 음량을 높이지 마세요. 불편하면 중단하세요.
Test paused|일시 정지
Can you hear the tone?|소리가 들리나요?
Resume test|테스트 재개
I can hear it|들려요
I can’t hear it|안 들려요
Pause|일시 정지
Wait for green|초록색을 기다리세요
Do not tap yet.|아직 누르지 마세요.
TAP NOW|지금 누르세요!
Too soon!|너무 빨라요!
Tap to retry.|눌러서 다시 시도하세요.
Tap to continue.|눌러서 계속하세요.
Memorize the pattern|패턴을 기억하세요
Recreate the pattern|패턴을 재현하세요
Perfect!|완벽해요!
Pattern missed|패턴이 일치하지 않습니다
Remember the bright tiles.|빛나는 타일을 기억하세요.
Tap the tiles you remember.|기억한 타일을 누르세요.
Feel the time|시간을 느껴 보세요
Your estimate|예상 시간
Estimate the interval|시간 간격을 맞혀 보세요
Target interval|목표 시간
Start timer|타이머 시작
Stop timer|타이머 정지
See results|결과 보기
Next interval|다음 단계
Select all the dots you saw|보았던 점을 모두 선택하세요
Round complete|라운드 완료
Look at the center cross|중앙 십자 표시를 응시하세요
Keep looking at +.|계속 + 표시를 응시하세요.
Submit selections|선택 제출
Did not see any|아무것도 보이지 않았어요
TEST COMPLETE|테스트 완료
GAME SCORE / 100|게임 점수 / 100
Try again|다시 시도
All tests|모든 테스트
 All tests| 모든 테스트
YOUR LAB|나의 기록
Your Human Profile|나의 휴먼 프로필
View profile|프로필 보기
OVERALL GAME SCORE|종합 게임 점수
TESTS COMPLETED|완료한 테스트
TOTAL ATTEMPTS|전체 시도
Personal bests|개인 최고 기록
Recent attempts|최근 기록
Not tested yet|아직 측정하지 않음
Share|공유
Cancel|취소
Clear results|기록 삭제
Delete cloud scores|클라우드 기록 삭제
Reset local results|기기 기록 초기화
Save scores across devices|여러 기기에서 기록 저장
Move my scores|내 기록 옮기기
Keep on device|기기에 유지
Loading saved scores…|저장된 기록 불러오는 중…
Your scores are saved locally on this browser.|기록은 현재 브라우저에 저장됩니다.
About HumanTest|HumanTest 소개
Explore tests|테스트 둘러보기
How your score is calculated|점수 계산 방식
The science and limitations|과학적 배경과 한계
Scientific references|과학적 참고 자료
Try another test|다른 테스트 도전
Understand your result|결과 이해하기
Did you know?|알고 계셨나요?
What to do next|다음 단계`.split('\n').map(x=>x.split('|')));
function language(){if(typeof window==='undefined')return 'en';try{const v=localStorage.getItem('ht.language.v1');if(v==='en'||v==='ko')return v;}catch{}return /^ko(?:-|$)/i.test(navigator.language||'')?'ko':'en';}
function setLanguage(v){if(v!=='en'&&v!=='ko')return;try{localStorage.setItem('ht.language.v1',v);}catch{}location.reload();}
function tr(x){if(typeof x!=='string'||language()!=='ko')return x;if(Object.hasOwn(dictionary,x))return dictionary[x];if(x.endsWith(' Test')&&Object.hasOwn(dictionary,x.slice(0,-5)))return dictionary[x.slice(0,-5)]+' 테스트';return x;}
const h=(type,props,...children)=>React.createElement(type,props,...children.map(tr));
if(typeof document!=='undefined')document.documentElement.lang=language();
const { Component } = React;
const Fragment = React.Fragment || (({children}) => children);
const clamp = (n, a=0, b=100) => Math.min(b, Math.max(a,n));
const score = n => Math.round(clamp(n));
const rand = n => Math.floor(Math.random()*n);
const median = xs => {const s=[...xs].sort((a,b)=>a-b);return (s[Math.floor((s.length-1)/2)]+s[Math.floor(s.length/2)])/2;};
const average = xs => xs.reduce((a,b)=>a+b,0)/xs.length;
const fmt = n => Number(n).toLocaleString('en-US');
const TESTS = [
 {id:'color',name:'Color Vision',tag:'VISION',description:'Find the one shade that doesn’t belong. Can you reach level 15?',icon:'eye',accent:'#82d9ba',duration:'1–2 min',unit:'levels',rules:'15 increasingly subtle rounds. One selection per round. Your score is correct answers out of 15.'},
 {id:'hearing',name:'Hearing Age',tag:'HEARING',description:'Discover the highest pitch you can hear, from 1 to 20 kHz.',icon:'headphones',accent:'#a9b9ff',duration:'2 min',unit:'Hz',rules:'Select an ear and start listening. Tap “I can hear it” to advance or “I can’t hear it” to finish immediately. After two missed attempts at the same pitch, the test automatically ends. Keep your volume at a comfortable fixed setting.'},
 {id:'reaction',name:'Reaction Time',tag:'REFLEX',description:'Tap as quickly as possible when the signal turns green.',icon:'bolt',accent:'#ffd18b',duration:'30 sec',unit:'ms',rules:'Five valid attempts. Wait for green; early taps do not count and the trial is retried. Lower median time is better.'},
 {id:'memory',name:'Visual Memory',tag:'COGNITION',description:'Memorize the highlighted squares and recreate the pattern.',icon:'brain',accent:'#e1b1fa',duration:'2–3 min',unit:'rounds',rules:'Ten increasingly difficult patterns. Memorize the lit tiles, then select exactly that many tiles. Each round is scored all-or-nothing.'},
 {id:'time',name:'Time Perception',tag:'COGNITION',description:'Feel the passage of time without looking at a clock.',icon:'clock',accent:'#e1b1fa',duration:'1 min',unit:'% accuracy',rules:'Estimate five intervals without counting on a device. Tap stop when you think the target time has elapsed.'},
 {id:'peripheral',name:'Peripheral Vision',tag:'VISION',description:'Track multiple brief flashes while keeping your eyes centered.',icon:'scan',accent:'#82d9ba',duration:'2–3 min',unit:'dots',rules:'Keep your gaze on the central cross. Two to five dots flash together around it. After they disappear, tap every position you saw and submit. You can select fewer than the number shown; wrong selections reduce your score.'}
];
const ICONS={eye:['M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z','M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z'],headphones:['M3 14v-3a9 9 0 0 1 18 0v3','M3 13h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm18 0h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-5Z'],wave:['M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4'],bolt:['m13 2-9 12h7l-1 8 10-12h-7l1-8Z'],brain:['M12 18V5a3 3 0 0 0-5.9-.7A4 4 0 0 0 4 11a4 4 0 0 0 2 7.4A3 3 0 0 0 12 18Zm0 0V5a3 3 0 0 1 5.9-.7A4 4 0 0 1 20 11a4 4 0 0 1-2 7.4A3 3 0 0 1 12 18ZM6 9l2 2m8 0 2-2'],clock:['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z','M12 6v6l4 2'],scan:['M8 3H3v5m13-5h5v5m0 8v5h-5M3 16v5h5','M6 12h12m-6-6v12'],arrow:['M5 12h14m-6-6 6 6-6 6'],back:['m12 5-7 7 7 7M5 12h14'],chart:['M3 3v18h18M7 16v-4m5 4V7m5 9v-7'],logo:['M12 2v20M2 12h20M5 5l14 14M19 5 5 19']};
function Icon({name,size=24}){return h('svg',{width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},...(ICONS[name]||[]).map((d,i)=>h('path',{d,key:i})));}
function Btn({children,onClick,secondary=false,disabled=false,...props}){return h('button',{...props,type:'button',onClick,disabled,className:`btn ${secondary?'secondary':''} ${props.className||''}`},children);}
function Progress({current,total}){return h('div',{className:'progress-wrap'},h('div',{className:'progress-label'},h('span',null,`ROUND ${current} / ${total}`),h('span',null,`${Math.round((current-1)/total*100)}%`)),h('div',{className:'progress',role:'progressbar','aria-valuenow':current-1,'aria-valuemax':total,'aria-valuemin':0},h('div',{style:{width:`${(current-1)/total*100}%`}})));}
function Stats({items}){return h('div',{className:'stats'},...items.map(([label,value],i)=>h('div',{className:'stat',key:i},h('span',null,label),h('strong',null,value))));}
function Intro({test,children,onStart}){return h('div',{className:'intro'},h('div',{className:'test-symbol',style:{color:test.accent}},h(Icon,{name:test.icon,size:44})),h('h2',null,'Ready to begin?'),h('p',null,test.rules),children,h(Btn,{onClick:onStart},'Start test ',h(Icon,{name:'arrow',size:18})));}
class TimedGame extends Component {
 constructor(props){super(props);this.timers=new Set();this.dead=false;}
 later(fn,ms){const t=setTimeout(()=>{this.timers.delete(t);if(!this.dead)fn();},ms);this.timers.add(t);return t;}
 clearTimers(){for(const t of this.timers)clearTimeout(t);this.timers.clear();}
 componentWillUnmount(){this.dead=true;this.clearTimers();}
 finish(result){if(this.completed)return;this.completed=true;this.clearTimers();this.props.onFinish(result);}
}
const colorDeltas=[42,34,28,23,19,15,12,10,8,6.5,5,4,3.2,2.4,1.6];
function colorRound(i){const n=3+Math.floor(i/3),hue=rand(360),sat=48+rand(26),light=38+rand(17);return {n,odd:rand(n*n),base:`hsl(${hue},${sat}%,${light}%)`,other:`hsl(${(hue+colorDeltas[i])%360},${sat}%,${light}%)`};}
class ColorGame extends TimedGame {
 state={phase:'intro',i:0,hits:0,round:null,feedback:null};
 start=()=>{this.started=performance.now();this.setState({phase:'play',round:colorRound(0)});};
 choose=(index)=>{if(this.lock||this.state.phase!=='play')return;this.lock=true;const {i,hits,round}=this.state;const ok=index===round.odd,next=hits+Number(ok);this.setState({hits:next,feedback:ok?'Correct':'Missed',selected:index});this.later(()=>{this.lock=false;if(i===14){const secs=(performance.now()-this.started)/1000;this.finish({value:next,display:`${next}/15`,score:score(next/15*100),details:[['Accuracy',`${Math.round(next/15*100)}%`],['Elapsed time',`${secs.toFixed(1)} s`]],note:'A shade-discrimination game, not a clinical color-blindness diagnosis.'});}else this.setState({i:i+1,round:colorRound(i+1),feedback:null,selected:null});},380);};
 render(){const {phase,i,hits,round,feedback,selected}=this.state;if(phase==='intro')return h(Intro,{test:this.props.test,onStart:this.start},h('small',{className:'notice'},'Screen settings and color filters affect this result.'));return h('div',{className:'game'},h(Progress,{current:i+1,total:15}),h('h2',null,'Find the different shade'),h('p',null,`Level ${i+1} · ${hits} correct`),h('div',{className:'tile-grid color-grid',style:{gridTemplateColumns:`repeat(${round.n},1fr)`}},...Array.from({length:round.n**2},(_,k)=>h('button',{key:k,type:'button','aria-label':`Tile ${k+1}`,className:`tile ${feedback&&k===round.odd?'correct-tile':''} ${feedback&&k===selected&&selected!==round.odd?'wrong-tile':''}`,style:{background:k===round.odd?round.other:round.base},onClick:()=>this.choose(k),disabled:!!feedback}))),h('div',{className:'feedback','aria-live':'polite'},feedback||'Choose one tile.'));}
}
class HearingGame extends TimedGame {
 state={phase:'intro',ear:'both',i:0,misses:0,remaining:3,error:''};
 componentDidMount(){document.addEventListener('visibilitychange',this.visibility);}
 componentWillUnmount(){super.componentWillUnmount();document.removeEventListener('visibilitychange',this.visibility);this.stopTone();if(this.ctx){this.ctx.onstatechange=null;this.ctx.close().catch(()=>{});}}
 stopTone(){if(this.osc){this.osc.onended=null;try{this.osc.stop();}catch{}try{this.osc.disconnect();}catch{}this.osc=null;}for(const n of this.nodes||[])try{n.disconnect();}catch{}this.nodes=[];}
 cancel(){this.generation=(this.generation||0)+1;this.active=false;this.clearTimers();this.stopTone();}
 visibility=()=>{if(document.hidden&&this.state.phase!=='intro'&&!this.completed)this.pause('Test paused while the page is hidden.');};
 pause=(message)=>{this.cancel();if(!this.dead&&!this.completed)this.setState({phase:'paused',misses:0,error:message});};
 start=async()=>{if(this.starting||this.dead)return;this.starting=true;this.cancel();const token=this.generation;this.setState({phase:'loading',error:''});try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('Audio is not supported in this browser.');if(!this.ctx){this.ctx=new AC();this.ctx.onstatechange=()=>{if(this.ctx.state!=='running'&&!this.dead&&!this.completed&&['tone','listen','gap'].includes(this.state.phase))this.pause('Audio was interrupted. Resume when ready.');};}await this.ctx.resume();if(this.dead||token!==this.generation)return;if(this.ctx.state!=='running')throw Error('Audio could not start.');this.playTone(this.state.i,0);}catch(e){if(!this.dead&&token===this.generation)this.pause(e.message||'Audio playback failed.');}finally{this.starting=false;}};
 playTone=(i,misses)=>{if(this.dead||this.completed)return;this.cancel();if(document.hidden||this.ctx?.state!=='running'){this.pause('Audio paused. Resume when ready.');return;}const ctx=this.ctx,hz=FREQS[i],token=this.generation;try{if(hz>=ctx.sampleRate/2){this.pause('Your device cannot generate this pitch. This run has not been scored.');return;}const osc=ctx.createOscillator(),gain=ctx.createGain();this.osc=osc;this.nodes=[gain];osc.type='sine';osc.frequency.value=hz;osc.connect(gain);const amp=10**(-30/20),t=ctx.currentTime;gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(amp,t+.06);gain.gain.setValueAtTime(amp,t+.7);gain.gain.linearRampToValueAtTime(0,t+.85);const ear=this.state.ear;if(ear==='both')gain.connect(ctx.destination);else{const merger=ctx.createChannelMerger(2);this.nodes.push(merger);gain.connect(merger,0,ear==='left'?0:1);merger.connect(ctx.destination);}this.active=true;this.setState({phase:'tone',i,misses,remaining:3,error:''});osc.onended=()=>{if(this.dead||!this.active||token!==this.generation)return;this.stopTone();this.setState({phase:'listen',remaining:3});for(let n=1;n<=2;n++)this.later(()=>{if(this.active&&token===this.generation)this.setState({remaining:3-n});},n*1000);this.later(()=>{if(this.active&&token===this.generation)this.missed();},3000);};osc.start(t);osc.stop(t+.87);}catch(e){this.pause(e.message||'Audio playback failed.');}};
 heard=()=>{if(!this.active||document.hidden||this.ctx?.state!=='running')return;const {i}=this.state;this.cancel();if(i+1===FREQS.length){this.complete(i+1,false);return;}this.setState({phase:'gap',i:i+1,misses:0},()=>this.later(()=>this.playTone(i+1,0),650));};
 missed=()=>{if(!this.active)return;if(document.hidden||this.ctx?.state!=='running'){this.pause('Audio paused. Resume when ready.');return;}const {i,misses}=this.state;this.cancel();if(misses===1){this.complete(i,true);return;}this.setState({phase:'gap',misses:1},()=>this.later(()=>this.playTone(i,1),800));};
 unheard=()=>{
  if(!this.active)return;
  if(document.hidden||this.ctx?.state!=='running'){this.pause('Audio paused. Resume when ready.');return;}
  this.complete(this.state.i,true,'Not heard');
 };
 complete=(streak,missed,reason='Not confirmed (2 missed responses)')=>{this.cancel();const threshold=streak?FREQS[streak-1]:null,ear=this.state.ear,name=ear==='both'?'Both ears':ear==='left'?'Left ear':'Right ear';this.finish({value:threshold,display:threshold===null?'Not detected':fmt(threshold)+' Hz',score:score(streak/FREQS.length*100),details:[['Consecutive pitches',streak+'/'+FREQS.length],['Channel',name]],trials:FREQS.map((x,j)=>({label:fmt(x)+' Hz',value:j<streak?'Heard':j===streak&&missed?reason:'Not tested'})),note:'A maximum audible pitch cannot establish your hearing age. Headphone response, volume, device and environment strongly influence the result.',group:ear});};
 render(){const {phase,ear,i,misses,remaining,error}=this.state;if(phase==='intro')return h(Intro,{test:this.props.test,onStart:this.start},h('div',{className:'audio-setup'},h('label',null,'Choose a channel'),h('div',{className:'segmented'},...['both','left','right'].map(v=>h('button',{key:v,type:'button',className:ear===v?'selected':'','aria-pressed':ear===v,onClick:()=>this.setState({ear:v})},v==='both'?'Both ears':v==='left'?'Left ear':'Right ear'))),h('p',{className:'notice'},'Use headphones in a quiet room. Start at low, comfortable volume; do not turn it up to chase faint or high pitches. Stop if uncomfortable.')));const active=phase==='tone'||phase==='listen';return h('div',{className:'game'},h(Progress,{current:i+1,total:FREQS.length}),h('h2',null,phase==='paused'?'Test paused':'Can you hear the tone?'),h('div',{className:'hearing-frequency'},fmt(FREQS[i]),h('small',null,' Hz')),h('div',{className:'audio-orb '+(phase==='tone'?'playing':'')},h(Icon,{name:'wave',size:50})),h('p',{'aria-live':'polite'},phase==='paused'?error:phase==='loading'?'Starting audio…':phase==='gap'?(misses?'No response. Repeating this pitch…':'Next pitch…'):misses?'Confirmation attempt · Tap only if you hear it.':'Tap as soon as you hear the tone.'),h('div',{className:'hearing-timer','aria-label':'Response time remaining'},phase==='listen'?remaining+' s remaining':phase==='tone'?'Tone playing':' '),phase==='paused'?h(Btn,{onClick:this.start},'Resume test'):h(Btn,{onClick:this.heard,disabled:!active,className:'heard-button'},'I can hear it'),phase!=='paused'&&h(Btn,{secondary:true,onClick:this.unheard,disabled:!active},'I can’t hear it'),phase!=='paused'&&h(Btn,{secondary:true,className:'pause-link',onClick:()=>this.pause('Take a break and resume when ready.'),disabled:phase==='loading'},'Pause'),h('small',{className:'notice'},'“I can’t hear it” ends the test immediately. Two timeouts at the same pitch also end it.'));}
}
class ReactionGame extends TimedGame {
 state={phase:'intro',times:[],early:0,last:null};
 wait=()=>{this.clearTimers();this.setState({phase:'wait'});this.later(()=>{this.setState({phase:'go'},()=>{this.ready=performance.now();});},1400+rand(2500));};
 tap=()=>{const {phase,times,early}=this.state;if(phase==='wait'){this.clearTimers();this.setState({phase:'early',early:early+1});}else if(phase==='go'&&this.ready!==undefined){const ms=Math.round(performance.now()-this.ready);this.ready=undefined;const next=[...times,ms];if(next.length===5){const m=Math.round(median(next));this.finish({value:m,display:`${m} ms`,score:score(100-(m-150)/5),details:[['Fastest',`${Math.min(...next)} ms`],['False starts',`${early}`]],trials:next.map((n,i)=>({label:`Attempt ${i+1}`,value:`${n} ms`})),note:'Browser, display refresh rate and touch hardware affect timing.'});}else this.setState({phase:'between',times:next,last:ms});}else if(phase==='between'||phase==='early')this.wait();};
 render(){const {phase,times,last}=this.state;if(phase==='intro')return h(Intro,{test:this.props.test,onStart:this.wait});const messages={wait:['Wait for green','Do not tap yet.'],go:['TAP NOW',''],early:['Too soon!','Tap to retry.'],between:[`${last} ms`,'Tap to continue.']};return h('div',{className:'game'},h(Progress,{current:times.length+1,total:5}),h('button',{type:'button',className:`reaction-pad ${phase}`,onMouseDown:e=>{if(e.button===0){e.preventDefault();this.tap();}},onTouchStart:e=>{e.preventDefault();this.tap();},onKeyDown:e=>{if(!e.repeat&&(e.key===' '||e.key==='Enter')){e.preventDefault();this.tap();}},onClick:e=>{if(e.detail===0)this.tap();},'aria-label':messages[phase][0]},h(Icon,{name:'bolt',size:48}),h('strong',null,messages[phase][0]),h('span',null,messages[phase][1])),h('p',null,`${times.length} of 5 valid attempts completed.`));}
}
function pattern(i){const n=3+Math.floor(i/3),count=3+i;const list=Array.from({length:n*n},(_,k)=>k);for(let j=list.length-1;j>0;j--){const r=rand(j+1);[list[j],list[r]]=[list[r],list[j]];}return {n,count,targets:list.slice(0,count)};}
class MemoryGame extends TimedGame {
 state={phase:'intro',i:0,hits:0,round:null,picks:[]};
 show=(i=0)=>{this.lock=false;this.setState({phase:'show',i,round:pattern(i),picks:[]});this.later(()=>this.setState({phase:'recall'}),1900+Math.floor(i/3)*200);};
 select=k=>{if(this.lock||this.state.phase!=='recall')return;const {picks,round,i,hits}=this.state;if(picks.includes(k)){this.setState({picks:picks.filter(x=>x!==k)});return;}const next=[...picks,k];if(next.length<round.count){this.setState({picks:next});return;}this.lock=true;const ok=next.every(x=>round.targets.includes(x)),total=hits+Number(ok);this.setState({phase:'feedback',picks:next,hits:total,ok});this.later(()=>{if(i===9)this.finish({value:total,display:`${total}/10`,score:total*10,details:[['Perfect patterns',`${total}`],['Missed patterns',`${10-total}`]],note:'A short visual pattern recall game, not a standardized memory assessment.'});else this.show(i+1);},900);};
 render(){const {phase,i,hits,round,picks,ok}=this.state;if(phase==='intro')return h(Intro,{test:this.props.test,onStart:()=>this.show()});return h('div',{className:'game'},h(Progress,{current:i+1,total:10}),h('h2',null,phase==='show'?'Memorize the pattern':phase==='recall'?'Recreate the pattern':ok?'Perfect!':'Pattern missed'),h('p',null,phase==='recall'?`${picks.length} / ${round.count} selected`:`${round.count} tiles · ${hits} perfect rounds`),h('div',{className:'tile-grid memory-grid',style:{gridTemplateColumns:`repeat(${round.n},1fr)`}},...Array.from({length:round.n**2},(_,k)=>{const target=round.targets.includes(k),picked=picks.includes(k);return h('button',{key:k,type:'button',className:`tile ${phase==='show'&&target?'lit':''} ${phase==='recall'&&picked?'lit':''} ${phase==='feedback'&&target?'correct-tile lit':''} ${phase==='feedback'&&picked&&!target?'wrong-tile':''}`,disabled:phase!=='recall','aria-label':`Tile ${k+1}`,'aria-pressed':picked,onClick:()=>this.select(k)});})),h('div',{className:'feedback'},phase==='show'?'Remember the bright tiles.':phase==='recall'?'Tap the tiles you remember.':'The highlighted tiles were the answer.'));}
}
const INTERVALS=[3,5,7,10,12];
class TimeGame extends TimedGame {
 state={phase:'intro',i:0,results:[]};
 start=()=>{this.started=performance.now();this.setState({phase:'timing'});};
 stop=()=>{if(this.state.phase!=='timing'||this.lock)return;this.lock=true;const {i,results}=this.state;const actual=(performance.now()-this.started)/1000;const target=INTERVALS[i];const next=[...results,{target,actual,error:Math.abs(actual-target)/target}];this.setState({phase:'feedback',results:next});this.lock=false;};
 next=()=>{const {i,results}=this.state;if(i===4){const accuracy=score((1-average(results.map(r=>r.error)))*100);this.finish({value:accuracy,display:`${accuracy}%`,score:accuracy,details:[['Mean absolute error',`${average(results.map(r=>Math.abs(r.actual-r.target))).toFixed(2)} s`],['Trials','5']],trials:results.map(r=>({label:`Target ${r.target} s`,value:`${r.actual.toFixed(2)} s`})),note:'Accuracy = 100% minus mean relative timing error, floored at zero.'});}else this.setState({i:i+1,phase:'ready'});};
 render(){const {phase,i,results}=this.state;if(phase==='intro')return h(Intro,{test:this.props.test,onStart:()=>this.setState({phase:'ready'})});const last=results[results.length-1];return h('div',{className:'game'},h(Progress,{current:i+1,total:5}),h('h2',null,phase==='timing'?'Feel the time':phase==='feedback'?'Your estimate':'Estimate the interval'),h('div',{className:'time-orb'},h(Icon,{name:'clock',size:34}),h('strong',null,phase==='feedback'?`${last.actual.toFixed(2)} s`:`${INTERVALS[i]} s`),h('span',null,phase==='feedback'?`Target: ${last.target} s`:'Target interval')),h('p',null,phase==='feedback'?`Absolute error: ${Math.abs(last.actual-last.target).toFixed(2)} s`:phase==='timing'?'No running clock is displayed.':'Tap start, then stop when the interval feels complete.'),h(Btn,{onClick:phase==='ready'?this.start:phase==='timing'?this.stop:this.next},phase==='ready'?'Start timer':phase==='timing'?'Stop timer':i===4?'See results':'Next interval'));}
}
const LOCS=Array.from({length:25},(_,k)=>[k%5,Math.floor(k/5)]).filter(([x,y])=>x===0||x===4||y===0||y===4).map(([x,y])=>[10+x*20,10+y*20]);
const FLASH_TIMES=[650,575,500,450,400,350,320,290,260,230,200,180];
const DOT_TOTAL=42;
const dotCount=i=>2+Math.floor(i/3);
class PeripheralGame extends TimedGame {
 state={phase:'intro',i:0,hits:0,wrong:0,perfect:0,targets:[],picks:[],trials:[]};
 flash=(i=0)=>{this.lock=false;const order=LOCS.map((_,k)=>k);for(let j=order.length-1;j>0;j--){const k=rand(j+1);[order[j],order[k]]=[order[k],order[j]];}this.setState({phase:'fixate',i,targets:order.slice(0,dotCount(i)),picks:[]});this.later(()=>this.setState({phase:'flash'},()=>this.later(()=>this.setState({phase:'answer'}),FLASH_TIMES[i])),850+rand(650));};
 select=k=>{if(this.lock||this.state.phase!=='answer')return;this.setState(s=>({picks:s.picks.includes(k)?s.picks.filter(x=>x!==k):s.picks.length<s.targets.length?[...s.picks,k]:s.picks}));};
 submit=()=>{if(this.lock||this.state.phase!=='answer')return;this.lock=true;const {i,targets,picks,hits,wrong,perfect,trials}=this.state;const hit=picks.filter(k=>targets.includes(k)).length,err=picks.length-hit,total=hits+hit,falseTotal=wrong+err,perfectTotal=perfect+Number(hit===targets.length),all=[...trials,{label:`Level ${i+1} · ${FLASH_TIMES[i]} ms`,value:`${hit}/${targets.length} · ${err} false`}];this.setState({phase:'feedback',hits:total,wrong:falseTotal,perfect:perfectTotal,trials:all});this.later(()=>{if(i===11)this.finish({version:2,value:total,dotTotal:DOT_TOTAL,falseSelections:falseTotal,perfectRounds:perfectTotal,display:`${total}/${DOT_TOTAL} dots`,score:score((total-falseTotal)/DOT_TOTAL*100),details:[['Detection rate',`${Math.round(total/DOT_TOTAL*100)}%`],['False selections',String(falseTotal)],['Perfect rounds',`${perfectTotal}/12`],['Shortest flash','180 ms']],trials:all,note:'Game score = (correct dots − false selections) / 42 × 100, floored at zero. This measures brief spatial attention and recall, not a clinical visual field.'});else this.flash(i+1);},850);};
 render(){const {phase,i,hits,targets,picks,trials}=this.state;if(phase==='intro')return h(Intro,{test:this.props.test,onStart:()=>this.flash()},h('small',{className:'notice'},'12 levels · 16 positions · 42 total dots. Keep your head and device still at a comfortable distance.'));return h('div',{className:'game'},h(Progress,{current:i+1,total:12}),h('h2',null,phase==='answer'?'Select all the dots you saw':phase==='feedback'?'Round complete':'Look at the center cross'),h('p',null,`Level ${i+1} · ${dotCount(i)} dots · ${FLASH_TIMES[i]} ms`),h('div',{className:'peripheral-field multi-field'},h('span',{className:'fixation','aria-hidden':true},'+'),...LOCS.map(([x,y],k)=>{const target=targets.includes(k),picked=picks.includes(k);return h('button',{key:k,type:'button',style:{left:`${x}%`,top:`${y}%`},className:`peripheral-dot ${phase==='flash'&&target?'flash':''} ${phase==='answer'?'answerable':''} ${phase==='answer'&&picked?'picked':''} ${phase==='feedback'&&target?(picked?'hit':'missed'):''} ${phase==='feedback'&&picked&&!target?'false-pick':''}`,disabled:phase!=='answer','aria-label':`Position ${k+1}`,'aria-pressed':phase==='answer'?picked:undefined,onClick:()=>this.select(k)});})),h('div',{className:'feedback','aria-live':'polite'},phase==='fixate'?'Keep looking at +.':phase==='flash'?'Keep looking at +.':phase==='answer'?`${picks.length}/${targets.length} selected · Tap again to undo.`:`${trials.at(-1).value} selections`),phase==='answer'&&h(Btn,{onClick:this.submit},picks.length?'Submit selections':'Did not see any'),phase==='feedback'&&h('small',{className:'notice'},'Green: correct · amber: missed · red: false selection'));}
}
const GAMES={color:ColorGame,hearing:HearingGame,reaction:ReactionGame,memory:MemoryGame,time:TimeGame,peripheral:PeripheralGame};
const STORAGE='humantest.results.v1';
function readHistory(){try{const data=JSON.parse(localStorage.getItem(STORAGE)||'[]');return Array.isArray(data)?data.filter(r=>r&&TESTS.some(t=>t.id===r.id)&&Number.isFinite(r.score)&&typeof r.display==='string'&&Number.isFinite(r.date)):[];}catch{return [];}}
function eligible(r){
 return r && TESTS.some(t=>t.id===r.id) && Number.isSafeInteger(r.date) && r.date>0 && r.date<=8640000000000000 &&
  (r.id!=='peripheral'||r.version===2) && !!makeResultSnapshot(r.id,r);
}
function guestBatch(){
 try{
  const raw=localStorage.getItem(STORAGE);
  const rows=JSON.parse(raw||'[]');
  if(!Array.isArray(rows))return null;
  const count=rows.filter(eligible).length;
  return count?{raw,rows,count}:null;
 }catch{return null;}
}
function bestFor(history,id){const all=history.filter(r=>r.id===id&&(id!=='peripheral'||r.version===2));return all.reduce((best,r)=>!best||r.score>best.score||(r.score===best.score&&id==='reaction'&&r.value<best.value)?r:best,null);}
function getRoute(){const s=location.hash.slice(1);return Object.hasOwn(pages,s)?s:routeForPath(location.pathname);}
function TestCard({test,best,onOpen}){return h('a',{className:'test-card',href:routePath(test.id),onClick:e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();onOpen();},style:{'--accent':test.accent}},h('div',{className:'card-top'},h('span',{className:'test-icon'},h(Icon,{name:test.icon,size:26})),h('span',{className:'category'},test.tag)),h('h3',null,test.name),h('p',null,test.description),h('div',{className:'card-bottom'},h('span',null,best?`Best: ${best.display}`:test.duration),h('span',{className:'card-arrow'},h(Icon,{name:'arrow',size:19}))));}
// Result interpretation is deliberately based on game performance, not clinical norms.
const INSIGHT_CONTENT = {
 color:{fact:'Color discrimination relies on comparing signals from different cone photoreceptors. Red–green color vision deficiency is the most common form of color vision deficiency.',tips:['Turn off Night Shift, color filters and tinted display modes for a repeat test. Use comfortable brightness in neutral lighting.','Compare results on the same screen. HSL hue steps are not perceptually uniform, so different randomized colors can have different difficulty.','If distinguishing colors in daily life is difficult, an eye professional can administer a validated color vision test.'],limit:'This test cannot confirm or rule out color vision deficiency.',sources:[['National Eye Institute · Color vision testing','https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness/testing-color-vision-deficiency'],['National Eye Institute · Types of color vision deficiency','https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness/types-color-vision-deficiency']]},
 hearing:{fact:'Age and cumulative noise exposure can reduce high-frequency hearing. The highest audible pitch alone cannot establish your biological hearing age or ability to understand speech.',tips:['Keep headphones at a comfortable fixed volume; never turn the volume up to chase a high pitch.','Use hearing protection in loud environments and take breaks from loud audio.','If you notice persistent ringing, difficulty understanding speech or a consistent difference between ears, arrange a professional hearing evaluation. Sudden hearing loss needs urgent medical attention.'],limit:'Headphone frequency response, device output and background noise strongly affect this result. No validated age estimate is available from this game.',sources:[['NIH · Age-related hearing loss','https://health.nih.gov/health-topics-a-z/age-related-hearing-loss'],['WHO · Safe listening','https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening'],['NIDCD · Sudden hearing loss','https://www.nidcd.nih.gov/health/sudden-deafness']]},
 reaction:{fact:'Reaction time combines sensory detection, attention, response selection and movement. Research on vigilance shows sleep loss increases slow responses and attention lapses.',tips:['Retest when well rested and free from distractions.','Use the same device, input method and refresh rate to compare attempts fairly.','Practice with a few warm-up trials, then compare several five-trial medians rather than your single fastest tap.'],limit:'This is a short browser task, not a measure of neurological health, driving fitness or a population percentile.',sources:[['Basner & Dinges · Vigilance and sleep loss (2011)','https://pubmed.ncbi.nlm.nih.gov/21532951/'],['Sleep deprivation and vigilant attention · Review','https://pmc.ncbi.nlm.nih.gov/articles/PMC6879580/']]},
 memory:{fact:'Classic experiments found that visual working memory can hold roughly three to four simple objects at once under particular conditions. Grouping and task design can change performance; grid tiles are not equivalent to independently remembered objects.',tips:['Try grouping nearby lit tiles into recognizable shapes rather than memorizing every square separately.','Use a distraction-free environment and repeat after adequate sleep.','Practice different patterns and track accuracy; improvement may reflect a strategy rather than a general memory gain.'],limit:'This game cannot measure IQ, diagnose memory impairment or estimate your biological brain age.',sources:[['Luck & Vogel · Nature (1997)','https://www.nature.com/articles/36846'],['Sleep deprivation and visual short-term memory','https://pmc.ncbi.nlm.nih.gov/articles/PMC3649827/']]},
 time:{fact:'Perceived duration is influenced by attention, memory and emotional state. Prospective timing tasks, where you know you must estimate a duration, differ from recalling how long an event lasted.',tips:['Test under similar conditions, without a clock, external rhythm or notifications.','Review whether you consistently stop too early or too late, then try another run.','Use a relaxed, consistent strategy; counting can improve the game but changes what it measures.'],limit:'This score describes timing accuracy in five intervals, not a validated measure of attention disorders or neurological health.',sources:[['Block & Gruber · Time perception, attention and memory (2014)','https://pubmed.ncbi.nlm.nih.gov/24365036/'],['Emotion and time perception · Meta-analysis (2023)','https://pubmed.ncbi.nlm.nih.gov/35879593/']]},
 peripheral:{fact:'Peripheral vision is your ability to see away from the point of fixation. A clinical visual field test measures sensitivity across controlled locations; this game combines brief off-center flash detection, divided spatial attention and short-term location recall.',tips:['Keep your gaze on the central cross and your viewing distance consistent.','Retest on the same screen in comfortable lighting, without moving your eyes toward the flash.','If you notice persistent blind spots or side-vision changes, arrange an eye exam. Sudden vision loss, a new curtain-like shadow or new flashes with floaters need urgent assessment.'],limit:'A small phone screen cannot reproduce a calibrated visual field exam; a high score does not rule out eye disease.',sources:[['National Eye Institute · Glaucoma and visual fields','https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/glaucoma'],['National Eye Institute · Retinal detachment','https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/retinal-detachment']]}
};
function getInsight(id,r){
 const c=INSIGHT_CONTENT[id],v=r.value,s=r.score;
 const tier=s>=85?'High game performance':s>=60?'Mid-range game performance':'Room to improve in this game';
 let meaning='',next='',metric='';
 if(id==='color'){meaning=`You identified ${v} of 15 different shades. `+(v>=13?'You solved most of the increasingly subtle challenges.':v>=9?'You solved a majority of the challenges, with some misses.':'Several shade differences were missed in this run; display settings and the particular colors matter.');metric=`${15-v} missed · ${s}% correct`;next=v===15?'Repeat with a new random set to check consistency.':'Try another run under the same lighting and compare your accuracy.';}
 if(id==='hearing'){meaning=v===null?'You did not detect the starting tone, so no consecutive pitch limit can be estimated. Check the audio setup before interpreting this result.':`You reported hearing consecutive pitches through ${fmt(v)} Hz. `+(v>=18000?'You reached the upper end of the pitches offered by the game.':v>=12000?'You detected several extended high-frequency tones.':'Your consecutive detection stopped earlier in the game; this can reflect hearing, headphone output or the listening setup.');metric=v===null?'Threshold unavailable':`${fmt(v/1000)} kHz · ${r.group||'both'} channel`;next='Compare each ear separately using the same headphones and fixed comfortable volume.';}
 if(id==='reaction'){meaning=`Your median response was ${v} ms (${(v/1000).toFixed(3)} seconds). `+(v<=250?'Your response was quick within this game’s scoring scale.':v<=400?'You responded reliably enough to complete the five-trial benchmark.':'Your median was slower on this game’s scale; distractions, fatigue and device latency may contribute.');metric='Median of 5 valid trials';next='Compare your next median against this result using the same input device.';}
 if(id==='memory'){meaning=`You reproduced ${v} of 10 patterns exactly. `+(v>=8?'You completed most of the increasingly complex patterns.':v>=5?'You recalled several complete patterns as the load increased.':'Some patterns exceeded what you reproduced in this session.');metric=`${10-v} missed patterns`;next='Try grouping tiles into shapes in the next run and compare exact pattern accuracy.';}
 if(id==='time'){const diffs=(r.trials||[]).map(t=>parseFloat(t.value)-parseFloat(t.label.replace('Target ',''))).filter(Number.isFinite);const bias=diffs.length?diffs.reduce((a,b)=>a+b,0)/diffs.length:null;meaning=`Your game accuracy was ${s}%. `+(s===0?'Your mean relative error was at least 100%.':`Your mean absolute relative timing error was approximately ${100-s}%.`)+(bias===null?'':` On average, you stopped ${Math.abs(bias).toFixed(2)} seconds ${bias>=0?'late':'early'}.`);metric=bias===null?'Five intervals':`Mean signed error: ${bias>=0?'+':''}${bias.toFixed(2)} s`;next='Use the individual trials to see whether you tend to underestimate or overestimate time.';}
 if(id==='peripheral'){const total=r.dotTotal||12,wrong=r.falseSelections||0,rate=Math.round(v/total*100);meaning=`You correctly located ${v} of ${total} brief targets and made ${wrong} false selections. `+(rate>=85?'You identified most targets even as the visual load increased.':rate>=60?'You located a majority of targets; some locations were missed as demands increased.':'Several targets were missed; attention, location recall, fixation and screen geometry can all contribute.');metric=`${total-v} missed · ${rate}% detection · ${wrong} false selections`;next=wrong>total-v?'Select only locations you confidently saw instead of guessing.':'Keep your gaze fixed and compare your accuracy at the faster, higher-dot levels on the same device.';}

 return {...c,tier,meaning,next,metric};
}
function ResultInsights({test,result}){const x=getInsight(test.id,result);return h('section',{className:'insights','aria-label':'Personalized result interpretation'},h('div',{className:'insight-heading'},h('span',{className:'eyebrow'},'HUMANTEST LAB NOTES'),h('h3',null,'Understand your result'),h('p',null,'Science-backed context · personalized to this attempt')),h('article',{className:'insight-card interpretation'},h('span',{className:'insight-kicker'},'01 / YOUR PERFORMANCE'),h('h4',null,x.tier),h('p',null,x.meaning),h('div',{className:'insight-metric'},x.metric),h('small',null,'Game-defined performance band, not a population ranking.')),h('article',{className:'insight-card'},h('span',{className:'insight-kicker'},'02 / THE SCIENCE'),h('h4',null,'Did you know?'),h('p',null,x.fact)),h('article',{className:'insight-card'},h('span',{className:'insight-kicker'},'03 / YOUR NEXT STEPS'),h('h4',null,'What to do next'),h('p',{className:'next-step'},x.next),h('ul',null,...x.tips.map((t,i)=>h('li',{key:i},t)))),h('article',{className:'insight-card'},h('span',{className:'insight-kicker'},'04 / INTERPRET WITH CARE'),h('p',null,x.limit)),h('details',{className:'insight-card insight-sources'},h('summary',null,'Scientific references'),...x.sources.map(([label,url])=>h('a',{key:url,href:url,target:'_blank',rel:'noopener noreferrer'},label,' ↗'))));}

function Result({test,result,account,onRetry,onHome,onProfile,profileUnlocked}){return h('div',{className:'result'},h('span',{className:'eyebrow'},'TEST COMPLETE'),h('div',{className:'score-ring',style:{'--score':`${result.score}%`,'--accent':test.accent}},h('div',null,h('strong',null,result.score),h('span',null,'GAME SCORE / 100'))),h('h2',null,result.display),h('p',null,'Your personal result'),h(Stats,{items:result.details||[]}),result.trials&&h('details',{className:'trial-details'},h('summary',null,'View individual trials'),...result.trials.map((t,i)=>h('div',{key:i},h('span',null,t.label),h('strong',null,t.value)))),h('p',{className:'notice'},result.note),h(ResultSharing,{test,result}),account,h(ResultInsights,{test,result}),h('div',{className:'profile-result-cta'},h('strong',null,profileUnlocked?'Your Human Profile is unlocked':'Your Human Profile is taking shape'),h('p',null,profileUnlocked?'See your six-test radar chart and share your scorecard.':'See how your personal bests look on the chart.'),h(Btn,{onClick:onProfile},'View Human Profile')),h('div',{className:'split-actions'},h(Btn,{secondary:true,onClick:onHome},'All tests'),h(Btn,{onClick:onRetry},'Try again')));}
function HomeWelcome({uid,firstName,bests,done,overall,go,login,status}){
 const next=TESTS.find((_,i)=>!bests[i]);
 const best=done.reduce((a,b)=>!a||b.score>a.score?b:a,null);
 const strongest=best&&TESTS[bests.indexOf(best)];
 return h('div',{className:'hero-copy welcome'},
  h('div',{className:'eyebrow'},h('span',{className:'status-dot'}),uid?' YOUR HUMAN PROFILE':' HUMANTEST · 6 TESTS'),
  uid?h('h1',null,'Welcome back',firstName&&h('em',null,', '+firstName)):
    h('h1',null,'How human',h('br'),h('em',null,'are you?')),
  !uid&&h('p',null,'Sign up or log in with Google to save scores across devices and share your Human Profile. New signed-in scores rank publicly under a nickname.'),
  uid&&!best&&!status&&h('p',null,'Take your first test to start building your Human Profile.'),
  best&&h('div',{className:'progress-summary'},
    h('span',null,'Completed',h('strong',null,done.length+' / '+TESTS.length)),
    h('span',null,'Strongest test',h('strong',null,strongest.name)),
    h('span',null,next?'Best score':'Overall',h('strong',null,(overall??best.score)+' / 100'))),
  status&&h('p',{role:'status'},status),
  h('div',{className:'hero-actions'},
    !uid&&cloud&&h(Btn,{onClick:login},'Continue with Google'),
    next&&h(Btn,{secondary:!uid&&!!cloud,onClick:()=>go(next.id)},uid?(best?'Continue testing':'Start testing'):'Play as guest'),
    (uid||!next)&&h(Btn,{secondary:!!next||!uid,onClick:()=>go('dashboard')},'Your dashboard')));
}
class App extends Component {
 state={uid:null,email:null,status:"",route:this.props.initialRoute||getRoute(),sharedToken:typeof window!=='undefined'&&['profile','sharedResult'].includes(getRoute())?location.hash.slice(1):'',history:readHistory(),result:null,session:0,storageError:false,confirmReset:false};
 componentDidMount(){
 if(cloud)this.subscription=cloud.auth.onAuthStateChange((event,session)=>{
  const uid=session?.user.id||null;
  if(uid===this.owner)return;
  this.owner=uid; if(uid)signedIn(session.user);
  if(!uid&&event==='INITIAL_SESSION')return;
  const generation=++this.generation;
  this.setState(s=>({batch:uid?guestBatch():null,moving:false,uid,firstName:String(session?.user.user_metadata?.given_name||session?.user.user_metadata?.full_name||"").trim().split(/\s+/)[0],email:session?.user.email,history:uid?[]:readHistory(),status:uid?'Loading saved scores…':'',confirmReset:false,result:null,session:s.session+1}));
  if(uid)setTimeout(async()=>{
   if(this.generation!==generation)return;
   try{
    const rows=await loadScores(uid);
    if(this.generation===generation)this.setState(s=>({history:[...s.history,...rows.filter(r=>!s.history.some(x=>x.attempt===r.attempt))].slice(0,500),status:s.status==='Loading saved scores…'?'':s.status}));
   }catch{if(this.generation===generation)this.setState({status:'Cloud history unavailable. Refresh to retry.'});}
  },0);
 }).data.subscription;
 if(location.hash&&Object.hasOwn(pages,location.hash.slice(1)))history.replaceState(null,'',routePath(this.state.route));window.addEventListener('popstate',this.sync);window.addEventListener('hashchange',this.sync);updateMetadata(this.state.route);trackPage(this.state.route);}
 componentWillUnmount(){this.generation++;this.subscription?.unsubscribe();window.removeEventListener('popstate',this.sync);window.removeEventListener('hashchange',this.sync);}
 sync=()=>{const route=getRoute(),sharedToken=['profile','sharedResult'].includes(route)?location.hash.slice(1):'';updateMetadata(route);trackPage(route);if(route!==this.state.route||sharedToken!==this.state.sharedToken){this.setState(s=>({route,sharedToken,result:null,session:s.session+1,confirmReset:false}));window.scrollTo(0,0);}};
 go=route=>{if(route===this.state.route&&!location.hash){this.setState(s=>({result:null,session:s.session+1}));}else {history.pushState(null,'',routePath(route));this.sync();}};
 shareAttempt=r=>{const snapshot=makeResultSnapshot(r.id,r);if(snapshot){history.pushState(null,'',resultLink(snapshot,location.origin));this.sync();}};
 generation=0;
 owner=null;
 login=async()=>{
  beginLogin();
  try{const {error}=await cloud.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/dashboard/'}});if(error)throw error;}
  catch{this.setState({status:'Google sign-in unavailable. You can keep playing as a guest.'});}
 };
 logout=async()=>{
  try{const {error}=await cloud.auth.signOut({scope:'local'});if(error)throw error;}
  catch{this.setState({status:'Sign-out failed. Please retry.'});}
 };
 moveGuests=async()=>{
  const {uid,batch,moving}=this.state;
  if(!uid||!batch||moving||this.owner!==uid)return;
  const generation=this.generation;
  const active=()=>generation===this.generation&&this.owner===uid;
  this.setState({moving:true,status:'Saving guest scores…',confirmReset:false});
  try{
   if(localStorage.getItem(STORAGE)!==batch.raw){
    this.setState({batch:guestBatch(),moving:false,status:'Guest history changed. Review the new count before importing.'});
    return;
   }
   const rows=batch.rows.map(r=>eligible(r)&&!r.attempt?{...r,attempt:crypto.randomUUID()}:r);
   const staged=JSON.stringify(rows);
   localStorage.setItem(STORAGE,staged);
   this.setState({batch:{...batch,raw:staged,rows}});
   const selected=rows.filter(eligible);
   await importScores(uid,selected);
   if(!active())return;
   const refreshed=await loadScores(uid);
   if(!active())return;
   const changed=localStorage.getItem(STORAGE)!==staged;
   if(!changed){
    const remaining=rows.filter(r=>!eligible(r));
    if(remaining.length)localStorage.setItem(STORAGE,JSON.stringify(remaining));
    else localStorage.removeItem(STORAGE);
   }
   this.setState(s=>({moving:false,batch:guestBatch(),
    history:[...new Map([...refreshed,...s.history].map(x=>[x.attempt,x])).values()].sort((a,b)=>b.date-a.date).slice(0,500),
    status:changed?'Scores saved. Guest history changed during import, so local copies were kept.':'Guest scores moved to your account.'}));
  }catch{
   if(active())this.setState({moving:false,batch:guestBatch(),status:'Could not confirm the transfer. Guest scores were kept. You can retry safely.'});
  }
 };
 account=()=>cloud&&h('div',{className:'profile-banner account-box'},
  h('div',null,h('strong',null,this.state.uid?this.state.email||'Signed in':'Save scores across devices'),
  h('p',null,this.state.uid?'New score summaries sync to your account; best ranked scores appear publicly under a nickname.':'Sign in to sync scores and optionally move your guest results. New signed-in scores rank publicly under a nickname.')),
  h(Btn,{disabled:this.state.moving,onClick:this.state.uid?this.logout:this.login},this.state.uid?'Sign out':'Continue with Google'),
  this.state.uid&&this.state.batch&&h('section',{className:'guest-transfer'},
   h('strong',null,'Move '+this.state.batch.count+' guest '+(this.state.batch.count===1?'score':'scores')+' to this account?'),
   h('p',null,'Only move your own scores. After we verify the summaries and dates, we’ll remove those guest attempts from this browser. Detailed trial logs won’t transfer.'),
   this.state.batch.rows.length>this.state.batch.count&&h('p',null,'Unsupported older scores will stay on this device.'),
   h('div',{className:'profile-actions'},
    h(Btn,{disabled:this.state.moving,onClick:this.moveGuests},this.state.moving?'Moving…':'Move my scores'),
    h(Btn,{secondary:true,disabled:this.state.moving,onClick:()=>this.setState({batch:null})},'Keep on device'))));
 save=result=>{
  const {route:id,uid}=this.state;
  if(!TESTS.some(t=>t.id===id))return;
  completed(id);
  const entry={...result,id,date:Date.now(),attempt:uid?crypto.randomUUID():undefined};
  const history=[entry,...this.state.history].slice(0,500);
  let storageError=false;
  if(!uid){try{const old=JSON.parse(localStorage.getItem(STORAGE)||"[]");const retired=Array.isArray(old)?old.filter(x=>x?.id==="sensitivity"):[];localStorage.setItem(STORAGE,JSON.stringify([...history,...retired]));}catch{storageError=true;}}
  this.setState({history,result:entry,storageError},()=>window.scrollTo(0,0));
  const generation=this.generation;
  if(uid)saveScore(uid,entry).catch(()=>{if(this.generation===generation)this.setState({status:'Score sync failed. This attempt is only in memory.'});});
 };
 reset=async()=>{
  const {uid}=this.state,generation=this.generation;
  if(uid){
   this.setState({confirmReset:false,status:'Clearing cloud history…'});
   try{const {error}=await cloud.from('humantest_scores').delete().eq('user_id',uid);if(error)throw error;
    if(generation===this.generation){this.generation++;this.setState({history:[],status:''});}
   }catch{if(generation===this.generation)this.setState({status:'Unable to clear cloud history.'});}
   return;
  }
  try{localStorage.removeItem(STORAGE);this.setState({history:[],confirmReset:false,storageError:false});}catch{this.setState({storageError:true,confirmReset:false});}
 };
 render(){const {route,history,result,session,storageError,confirmReset,sharedToken}=this.state;const bests=TESTS.map(t=>bestFor(history,t.id));const done=bests.filter(Boolean);const overall=done.length===TESTS.length?Math.round(average(done.map(x=>x.score))):null;const test=TESTS.find(t=>t.id===route);const Game=test&&GAMES[test.id];return h('div',{className:'app'},h('header',{className:'site-header'},h('div',{className:'header-inner'},h('a',{href:routePath('home'),className:'brand',onClick:e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();this.go('home');}},h('span',{className:'brand-mark'},h(Icon,{name:'logo',size:23})),h('span',null,'Human',h('b',null,'Test'),h('small',null,'LABS'))),h('nav',{'aria-label':'Main navigation'},...['home','dashboard','profile','leaderboard','about'].map((r,i)=>h('a',{key:r,href:routePath(r),className:route===r?'active':'',onClick:e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();this.go(r);}},['Tests','Dashboard','Profile','Leaderboard','About'][i]))),h('select',{className:'language-select','aria-label':'Language / 언어',value:language(),onChange:e=>setLanguage(e.target.value)},h('option',{value:'en'},'English'),h('option',{value:'ko'},'한국어')))),h('main',{className:'main'},this.state.status&&h('p',{role:'status',className:'notice'},this.state.status),storageError&&h('div',{className:'error-banner'},'Browser storage is unavailable. New results may not persist.'),route==='home'?h(Fragment,null,h('section',{className:'hero'},h(HomeWelcome,{...this.state,bests,done,overall,go:this.go,login:this.login}),h(HomeRanks,{key:this.state.uid||'guest',go:this.go})),h('section',{className:'section-head'},h('div',null,h('span',{className:'eyebrow'},'THE TESTS'),h('h2',null,'Discover your abilities')),h('span',{className:'muted'},'06 challenges')),h('div',{className:'test-grid'},...TESTS.map((t,i)=>h(TestCard,{key:t.id,test:t,best:bests[i],onOpen:()=>this.go(t.id)}))),h('div',{className:'bottom-banner'},h(Icon,{name:'chart',size:28}),h('div',null,h('strong',null,'Make it personal.'),h('p',null,`${done.length} of 6 tests completed. Track your progress over time.`)),h(Btn,{secondary:true,onClick:()=>this.go('dashboard')},'Dashboard ',h(Icon,{name:'arrow',size:16}))),h(AdSlot,{lang:language()})):route==='sharedResult'?h(SharedResultPage,{token:sharedToken,onGo:this.go}):route==='profile'?h(ProfilePage,{bests,onGo:this.go,sharedToken}):route==='leaderboard'?h(Leaderboard,{key:this.state.uid||'guest',uid:this.state.uid,tests:TESTS,login:this.login,go:this.go}):route==='dashboard'?h(Fragment,null,h('section',{className:'page-heading'},h('span',{className:'eyebrow'},'YOUR LAB'),h('h1',null,'Dashboard'),h('p',null,this.state.uid?'Showing up to 500 recent synced attempts.':'Your scores are saved locally on this browser.')),this.account(),h('div',{className:'profile-banner'},h('div',null,h('h2',null,'Your Human Profile'),h('p',null,done.length===6?'Your personal six-test scorecard is ready to share.':done.length+'/6 tests completed · Unlock your shareable scorecard.')),h(Btn,{onClick:()=>this.go('profile')},'View profile')),h('div',{className:'dashboard-metrics'},h('div',{className:'metric'},h('span',null,'OVERALL GAME SCORE'),h('strong',null,overall===null?'—':overall),h('small',null,overall===null?'Complete all six tests to unlock':'Average of six personal bests')),h('div',{className:'metric'},h('span',null,'TESTS COMPLETED'),h('strong',null,`${done.length}/6`),h('small',null,'Unique challenges')),h('div',{className:'metric'},h('span',null,'TOTAL ATTEMPTS'),h('strong',null,history.length),h('small',null,'Saved recent results (up to 500)'))),h('h2',null,'Personal bests'),h('div',{className:'dashboard-list'},...TESTS.map((t,i)=>h('button',{type:'button',className:'dashboard-row',key:t.id,onClick:()=>this.go(t.id)},h('span',{className:'test-icon',style:{color:t.accent}},h(Icon,{name:t.icon})),h('span',{className:'dash-name'},h('strong',null,t.name),h('small',null,bests[i]?bests[i].display:'Not tested yet')),h('span',{className:'mini-bar'},h('span',{style:{width:`${bests[i]?.score||0}%`,background:t.accent}})),h('b',null,bests[i]?`${bests[i].score}/100`:'—'),h(Icon,{name:'arrow',size:17})))),h('h2',null,'Recent attempts'),history.length?h('div',{className:'history'},...history.slice(0,20).map((r,i)=>h('div',{key:i,className:'history-row'},h('span',null,TESTS.find(t=>t.id===r.id).name,r.group?` · ${r.group}`:''),h('span',null,r.display),h('span',null,new Date(r.date).toLocaleDateString()),makeResultSnapshot(r.id,r)&&h('button',{type:'button',className:'history-share',onClick:()=>this.shareAttempt(r),'aria-label':'Share '+TESTS.find(t=>t.id===r.id).name+' result'},'Share')))):h('p',null,'No results yet. Complete a test to begin.'),history.length>0&&!this.state.moving&&h('div',{className:'reset'},confirmReset?h(Fragment,null,h('span',null,this.state.uid?'Permanently delete all cloud scores for this account on every device?':'Permanently clear guest scores on this device?'),h(Btn,{secondary:true,onClick:()=>this.setState({confirmReset:false})},'Cancel'),h(Btn,{onClick:this.reset},'Clear results')):h(Btn,{secondary:true,onClick:()=>this.setState({confirmReset:true})},this.state.uid?'Delete cloud scores':'Reset local results'))):route==='about'?h('section',{className:'about page-heading'},h('span',{className:'eyebrow'},'THE PROJECT'),h('h1',null,'About HumanTest'),h('p',null,'HumanTest is a collection of recreational sensory and cognitive challenges. It is designed to help you explore personal performance, not to diagnose or measure health clinically.'),h('h2',null,'How scores work'),h('p',null,'Each challenge produces a raw result and a 0–100 game score. Color and memory use percent correct. Peripheral vision uses (correct dots − false selections) / 42 × 100, floored at zero. Older single-dot peripheral results remain in history but do not count toward current personal bests. The hearing score uses the consecutive detected levels divided by total levels. Reaction uses 100 − (median milliseconds − 150)/5, clamped to 0–100. Time perception uses 100 × (1 − mean relative absolute error), clamped to 0–100. The overall score is the average of all six best scores, available after completing every test.'),h('h2',{id:'privacy'},language()==='ko'?'개인정보 및 광고':'Limits and privacy'),h('p',null,language()==='ko'?'홈페이지에 Google AdSense 광고가 표시될 수 있습니다. Google 및 제휴 광고 업체는 이 사이트와 다른 사이트의 방문 기록을 바탕으로 쿠키를 사용해 광고를 게재하고 맞춤설정할 수 있습니다. 광고 요청 시 IP 주소와 브라우저 정보가 전송될 수 있습니다. 테스트 점수와 계정 정보는 광고 타겟팅에 제공하지 않습니다.':'The homepage may show a Google AdSense ad. Google and other vendors may use cookies to serve and personalize ads based on visits to this and other sites. Ad requests may send your IP address and browser details to Google. We exclude scores and account details from ad targeting.'),h('p',null,language()==='ko'?'Google 맞춤 광고 해제 및 데이터 사용 안내 · ':'To opt out of Google personalized ads, visit ',h('a',{href:'https://myadcenter.google.com/'},'My Ad Center'),' · ',h('a',{href:'https://policies.google.com/technologies/partner-sites'},language()==='ko'?'Google 데이터 사용 방식':'How Google uses data'),' · ',h('a',{href:'https://optout.aboutads.info/'},language()==='ko'?'기타 광고 업체 설정':'Other vendor choices')),h('p',null,'If you allow analytics, Google Analytics uses cookies to measure visits, referral sources, which tests you finish, and Google sign-ups and logins. We exclude scores, account details and shared result codes from analytics events. Change your choice above the footer.'),h('p',null,'These scores are not population percentiles. Results depend on your hardware, settings, environment, and practice. The hearing challenge does not establish biological hearing age. The color challenge does not diagnose color blindness. Peripheral vision does not measure a medical visual field.'),h('p',null,'Guests keep up to 500 attempts in this browser. Optional Google accounts store score summaries, channel or false selections and timestamps in Supabase. The dashboard shows the latest 500. Older cloud scores remain until deleted. You can move eligible guest score summaries into your account from the dashboard. Personal bests are computed from those retained attempts, including different audio channels.'),h(Btn,{onClick:()=>this.go('home')},'Explore tests')):test?h(Fragment,null,h('button',{className:'back-link',type:'button',onClick:()=>this.go('home')},h(Icon,{name:'back',size:17}),' All tests'),h('section',{className:'test-heading'},h('span',{className:'test-icon',style:{color:test.accent}},h(Icon,{name:test.icon,size:30})),h('div',null,h('div',{className:'eyebrow'},test.tag),h('h1',null,test.name+' Test'),h('p',null,test.description))),h('section',{className:'test-panel',style:{'--accent':test.accent}},result?h(Result,{test,result,account:this.state.uid?null:this.account(),profileUnlocked:done.length===6,onProfile:()=>this.go('profile'),onRetry:()=>this.setState(s=>({result:null,session:s.session+1})),onHome:()=>this.go('home')}):h(Game,{key:`${test.id}-${session}`,test,onFinish:this.save})),h('div',{className:'under-panel'},h('span',null,'Personal best: ',h('strong',null,bestFor(history,test.id)?.display||'—')),h('span',null,'Recreational benchmark · Not a medical test')),h(TestGuide,{test})):null),h(AnalyticsChoice,{route}),h('footer',{className:'footer'},h('span',null,'HumanTest © ',new Date().getFullYear()),h('a',{href:'/about/#privacy'},language()==='ko'?'개인정보 및 광고':'Privacy & ads')));}
}
function TestGuide({test}){const x=INSIGHT_CONTENT[test.id];return h('section',{className:'test-guide'},h('h2',null,'How the '+test.name.toLowerCase()+' test works'),h('p',null,test.rules),h('h3',null,'How your score is calculated'),h('p',null,pages[test.id].measure),h('h3',null,'The science and limitations'),h('p',null,x.fact),h('p',null,x.limit),h('h3',null,'Tips for a consistent result'),h('ul',null,...x.tips.map(t=>h('li',{key:t},t))),h('h3',null,'Scientific references'),h('ul',null,...x.sources.map(([label,url])=>h('li',{key:url},h('a',{href:url},label)))),h('h3',null,'Try another test'),h('ul',{className:'related-tests'},...TESTS.filter(t=>t.id!==test.id).map(t=>h('li',{key:t.id},h('a',{href:routePath(t.id)},t.name+' Test')))));}
export { App };
