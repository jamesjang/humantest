import React from 'react';
const env=import.meta.env || {};
const client=env.VITE_ADSENSE_CLIENT;
const slots={home:env.VITE_ADSENSE_HOME_SLOT,result:env.VITE_ADSENSE_RESULT_SLOT};
const enabled=env.VITE_ADSENSE_ENABLED==='true' && /^ca-pub-\d{16}$/.test(client);
const h=React.createElement;
export function AdSlot({placement}){
 const ref=React.useRef(null);
 const slot=slots[placement];
 const active=enabled && /^\d{1,20}$/.test(slot);
 React.useEffect(()=>{
  const unit=ref.current;
  if(!active||!unit)return;
  const show=()=>{
   if(!unit.isConnected||!unit.offsetWidth||unit.dataset.requested)return;
   unit.dataset.requested='yes';
   if(!document.getElementById('ht-adsense')){
    const script=document.createElement('script');
    script.id='ht-adsense';script.async=true;script.crossOrigin='anonymous';
    script.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+client;
    script.onerror=()=>{script.remove();if(unit.isConnected)unit.parentElement.hidden=true;};
    document.head.appendChild(script);
   }
   try{(window.adsbygoogle=window.adsbygoogle||[]).push({});}
   catch{unit.parentElement.hidden=true;}
  };
  if(!window.IntersectionObserver){show();return;}
  const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))show();},{rootMargin:'200px'});
  observer.observe(unit);
  return ()=>observer.disconnect();
 },[active,slot]);
 if(!active)return null;
 return h('aside',{className:'ht-ad','aria-label':'Advertisement'},h('span',null,'Advertisement'),
  h('ins',{ref,className:'adsbygoogle',style:{display:'block'},'data-ad-client':client,'data-ad-slot':slot,'data-ad-format':'auto','data-full-width-responsive':'true'}));
}
