import React from 'react';
import {pages} from './seo.js';

const id='G-ZCTHY3WFRB';
const host='https://www.humantest.io';
const live=typeof window!=='undefined'&&location.origin===host;
const key='ht.analytics.v1';
const h=React.createElement;
let enabled=false, lastPage='', source='';
function preference(){
 try{return live&&localStorage.getItem(key);}catch{return null;}
}
function tag(){window.dataLayer.push(arguments);}
function start(){
 if(!live||enabled)return;
 enabled=true;
 window.dataLayer=window.dataLayer||[];
 window['ga-disable-'+id]=false;
 try{
  const ref=new URL(document.referrer);
  if(ref.protocol==='https:'&&ref.origin!==host)source=ref.origin+'/';
 }catch{}
 tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 tag('js',new Date());
 tag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,
  page_location:host+location.pathname,page_referrer:source});
 const script=document.createElement('script');
 script.async=true;
 script.referrerPolicy='no-referrer';
 script.src='https://www.googletagmanager.com/gtag/js?id='+id;
 document.head.append(script);
}
export function trackPage(route){
 if(!enabled||!Object.hasOwn(pages,route)||lastPage===route)return;
 const p=pages[route];
 const info={page_location:host+p.path,page_title:p.title,page_referrer:lastPage?host+pages[lastPage].path:source};
 tag('set',info);
 tag('event','page_view',info);
 lastPage=route;
}
export function completed(test){
 if(enabled)tag('event','test_complete',{test_name:test});
}
export function beginLogin(){
 try{if(enabled)sessionStorage.setItem('ht.oauth.start',String(Date.now()));}catch{}
}
export function signedIn(user){
 if(!enabled||!user)return;
 try{
  const started=Number(sessionStorage.getItem('ht.oauth.start'));
  sessionStorage.removeItem('ht.oauth.start');
  const created=Date.parse(user.created_at);
  const login=Date.parse(user.last_sign_in_at);
  if(!started||Date.now()-started>1800000||login<started-30000||!Number.isFinite(login))return;
  tag('event',created>=started-30000&&Math.abs(login-created)<10000?'sign_up':'login',{method:'Google'});
 }catch{}
}
if(preference()==='yes')start();
export function AnalyticsChoice({route}){
 const [open,setOpen]=React.useState(!preference());
 if(!live)return null;
 function choose(allow){
  try{localStorage.setItem(key,allow?'yes':'no');}catch{}
  setOpen(false);
  if(allow){start();trackPage(route);}
  else if(enabled){
   enabled=false;
   window['ga-disable-'+id]=true;
   for(const name of ['_ga','_ga_'+id.slice(2)]){
    for(const domain of ['','.humantest.io','www.humantest.io'])
     document.cookie=name+'=; Max-Age=0; Path=/; Secure'+(domain?'; Domain='+domain:'');
   }
   location.reload();
  }
 }
 if(!open)return h('button',{className:'analytics-settings',onClick:()=>setOpen(true)},'Analytics settings');
 return h('aside',{className:'analytics-choice','aria-label':'Optional analytics'},
  h('span',null,'Allow Google Analytics cookies to measure visits, referrals, test completions and sign-ins? Scores stay out of Analytics.'),
  ...['Allow','Decline'].map(label=>h('button',{key:label,className:'btn secondary',onClick:()=>choose(label==='Allow')},label)));
}
