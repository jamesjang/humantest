import React from 'react';

const env=import.meta.env || {};
const client=env.VITE_ADSENSE_CLIENT;
const slot=env.VITE_ADSENSE_HOME_SLOT;
const enabled=env.VITE_ADSENSE_ENABLED==='true' &&
 /^ca-pub-\d{16}$/.test(client) && /^\d{1,20}$/.test(slot);
const h=React.createElement;
let requested=false;

// Never request on previews, shared URLs, OAuth redirects or private pages.
function eligible(){
 return location.href==='https://www.humantest.io/' &&
  document.querySelector('meta[name="site-indexing"]')?.content==='enabled';
}

export function AdSlot({lang}){
 const ref=React.useRef(null);
 const [visible,setVisible]=React.useState(()=>enabled && typeof window!=='undefined' &&
  !requested && eligible() && !!window.IntersectionObserver);
 React.useEffect(()=>{
  if(!visible)return;
  const unit=ref.current;
  let mounted=true;
  const observer=new IntersectionObserver(entries=>{
   if(!mounted || !entries.some(e=>e.isIntersecting) || !unit.offsetWidth)return;
   observer.disconnect();
   if(requested || !eligible()){setVisible(false);return;}
   // One request per document, including back navigation and repeated test runs.
   requested=true;
   const script=document.createElement('script');
   script.async=true;
   script.crossOrigin='anonymous';
   script.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+client;
   script.onerror=()=>{if(mounted)setVisible(false);};
   script.onload=()=>{
    if(!mounted || !unit.isConnected)return;
    if(!eligible()){setVisible(false);return;}
    try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}
    catch{setVisible(false);}
   };
   document.head.appendChild(script);
  });
  observer.observe(unit);
  return ()=>{mounted=false;observer.disconnect();};
 },[visible]);
 if(!visible)return null;
 const label=lang==='ko'?'광고':'Advertisement';
 return h('aside',{className:'ht-ad','aria-label':label},
  h('span',null,label),
  h('ins',{ref,className:'adsbygoogle',style:{display:'block'},
   'data-ad-client':client,'data-ad-slot':slot,'data-ad-format':'horizontal',
   'data-full-width-responsive':'false'}));
}
