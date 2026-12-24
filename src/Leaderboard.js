import React,{useState,useEffect} from 'react';
import {cloud} from './cloud.js';
const h=React.createElement;
export function Leaderboard({uid,tests,login,go}){
 const [board,choose]=useState('overall'),[data,setData]=useState(null),[member,setMember]=useState(null);
 const [name,setName]=useState(''),[busy,setBusy]=useState(false),[error,fail]=useState(''),[version,refresh]=useState(0);
 const test=tests.find(t=>t.id===board);
 useEffect(()=>{
  let live=true;
  setData(null);fail('');
  if(!cloud)return;
  (async()=>{
   const [result,own]=await Promise.all([cloud.rpc('ht_leaderboard',{board}),uid?cloud.from('ht_players').select('nickname').eq('user_id',uid).maybeSingle():Promise.resolve({})]);
   if(!live)return;
   if(result.error||own.error)throw Error();
   setMember(own.data?.nickname||'');setData(result.data);
  })().catch(()=>{if(live)fail('Could not load rankings. Try refreshing.');});
  return ()=>{live=false;};
 },[board,version,uid]);
 async function change(e){
  e.preventDefault();if(busy||!uid)return;
  setBusy(true);fail('');
  try{
   const table=cloud.from('ht_players');
   const result=await (member?table.delete().eq('user_id',uid):table.insert({user_id:uid,nickname:name.trim()}));
   if(result.error)throw result.error;
   setName('');setData(null);refresh(v=>v+1);
  }catch(err){fail(err.code==='23505'?'That nickname is taken. Try another.':'Could not save your choice. Please retry.');}
  finally{setBusy(false);}
 }
 const mine=data?.entries.find(x=>x.mine);
 return h('section',{className:'leaders',style:{'--accent':test?.accent||'#82d9ba'}},
  h('div',{className:'page-heading'},h('h1',null,'Leaderboard'),h('p',null,'Compare your personal bests with other HumanTest players.')),
  h('div',{className:'board-tabs'},...[{id:'overall',name:'Overall'},...tests].map(t=>h('button',{key:t.id,'aria-pressed':board===t.id,onClick:()=>choose(t.id),disabled:busy},t.name))),
  h('div',{className:'board-body'},
   h('div',{className:'board-head'},h('h2',null,test?.name||'Overall'),data&&h('span',null,data.total+' player'+(data.total===1?'':'s')),cloud&&h('button',{className:'history-share',disabled:busy,onClick:()=>refresh(v=>v+1)},'Refresh')),
   h('p',null,test?(board==='reaction'?'Lower median times win ties.':'Your highest game score counts.'):'Complete all six tests to rank by your average personal best.'),
   error&&h('p',{role:'alert'},error),
   !cloud?h('p',null,'Rankings are unavailable on this deployment.'):!data?!error&&h('p',{role:'status'},'Loading rankings…'):
   !data.total?h('div',{className:'board-empty'},h('strong',null,'No ranked players yet'),h('p',null,'Join the leaderboard and complete '+(test?'this test':'all six tests')+' to appear here.')):
   h('table',null,h('thead',null,h('tr',null,...['Rank','Player',board==='reaction'?'Median':'Score'].map(x=>h('th',{key:x},x)))),
    h('tbody',null,...data.entries.map(x=>h('tr',{key:x.nickname,className:x.mine?'my-rank':''},h('td',null,'#'+x.place),h('td',null,x.nickname,x.mine?' (you)':''),h('td',null,board==='reaction'?x.ms+' ms':x.score+'/100'))))),
   h('small',null,'Top 50 plus your rank. Based on each player’s latest 500 synced attempts, including imports. Scores are self-reported.')),
  cloud&&h('form',{onSubmit:change,className:'board-body board-join'},
   h('h2',null,member?'Playing as '+member:'Join the leaderboard'),
   h('p',null,member?(mine?'You rank #'+mine.place+' here. ':'No qualifying score here yet. ')+'Leaving hides your rankings and keeps your private scores.':'Joining publishes your nickname and best scores across all boards, including future results. Your email and individual attempts stay private.'),
   !uid?h('button',{type:'button',className:'btn',onClick:login},'Continue with Google'):data&&h(React.Fragment,null,
    !member&&h('label',null,'Public nickname',h('input',{required:true,value:name,onChange:e=>setName(e.target.value),maxLength:20,pattern:'[A-Za-z0-9_]{3,20}',placeholder:'3–20 letters, numbers or _',autoComplete:'off'})),
    h('button',{className:member?'btn secondary':'btn',disabled:busy},busy?'Saving…':member?'Leave leaderboard':'Join leaderboard'))),
  h('button',{className:'btn secondary',onClick:()=>go(test?.id||'home')},test?'Play '+test.name:'Explore tests'));
}

export function HomeRanks({go}){
 const [leaders,set]=useState(null);
 useEffect(()=>{
  if(!cloud)return;
  let active=true;
  (async()=>{
   const {data,error}=await cloud.rpc('ht_leaderboard',{board:'overall'});
   if(active)set(error?false:data.entries);
  })().catch(()=>{if(active)set(false);});
  return ()=>{active=false;};
 },[]);
 return h('aside',{className:'home-ranks'},
  h('h2',null,'Leaderboard'),h('span',null,'Overall · All six tests'),
  !cloud||leaders===false?h('p',null,'Rankings are temporarily unavailable.'):
  !leaders?h('p',null,'Loading rankings…'):
  leaders.length?h('ol',null,...leaders.slice(0,3).map(x=>h('li',{key:x.nickname},h('b',null,'#'+x.place),h('strong',null,x.nickname),h('span',null,x.score,h('small',null,' / 100'))))):
  h('div',{className:'first-place'},h('strong',null,'Claim the first spot'),h('p',null,'Complete all six tests and join with a nickname to appear here.')),
  leaders&&leaders.some(x=>x.mine)&&h('p',null,'Your overall rank · #'+leaders.find(x=>x.mine).place),
  h('a',{href:'/leaderboard/',onClick:e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();go('leaderboard');}},'View full leaderboard →'));
}
