export const pages={
 home:{path:'/',title:'Free Reaction Time, Memory, Hearing & Vision Tests | HumanTest',description:'Try six free tests of reaction time, memory, hearing, color vision, peripheral vision and time perception. Get instant scores and share your Human Profile.'},
 color:{path:'/color-vision-test/',title:'Color Vision Test – 15-Level Color Hue Challenge | HumanTest',description:'Find the different shade in 15 increasingly difficult color grids. Get your score, learn about color discrimination and understand the limits of the game.',measure:'Correct answers out of 15. Each round presents one different hue among otherwise matching tiles. The 0–100 score is the proportion of correct answers, not a color blindness diagnosis.'},
 hearing:{path:'/hearing-age-test/',title:'Hearing Age Test – High Frequency Hearing Challenge | HumanTest',description:'Explore the highest consecutive frequency you can hear from 1,000 to 20,000 Hz. Try either ear with headphones at a comfortable fixed volume.',measure:'The result reports the highest consecutive frequency you marked as audible. Higher pitch is not higher volume. The game cannot calculate a validated hearing age.'},
 reaction:{path:'/reaction-time-test/',title:'Reaction Time Test – Measure Your Reflexes in Milliseconds | HumanTest',description:'Tap when the signal turns green. Measure your median visual reaction time across five valid attempts and learn what can affect your speed.',measure:'Five valid reaction times are collected. Your result is the median in milliseconds; false starts are retried. The game score is 100 − (median milliseconds − 150)/5, clamped to 0–100.'},
 memory:{path:'/visual-memory-test/',title:'Visual Memory Test – 10-Level Pattern Recall Game | HumanTest',description:'Memorize highlighted tiles and recreate increasingly complex patterns. Get your visual memory game score and practical recall strategies.',measure:'Ten patterns are scored all-or-nothing. Each completely reproduced pattern earns ten points toward the 100-point game score.'},
 time:{path:'/time-perception-test/',title:'Time Perception Test – Estimate Time Without a Clock | HumanTest',description:'Estimate five hidden time intervals and discover how accurately you perceive elapsed time. Review your errors and learn about subjective timing.',measure:'Your score is 100 × (1 − mean absolute relative timing error), clamped to 0–100. The raw times show where you stopped too early or late.'},
 peripheral:{path:'/peripheral-vision-test/',title:'Peripheral Vision Test – Multi-Dot Visual Attention Game | HumanTest',description:'Keep looking at the center while two to five dots flash around it. Play 12 levels with 42 targets and see your detection accuracy and false selections.',measure:'Across 12 rounds, 42 dots appear at 16 possible locations. Flash duration decreases from 650 to 180 ms. Score = (correct locations − false selections) / 42 × 100, floored at zero.'},
 about:{path:'/about/',title:'About HumanTest – Test Methods, Scoring and Privacy',description:'Learn how HumanTest calculates scores, what the six games measure, their limitations and how local result storage works.'},
 profile:{path:'/human-profile/',title:'Human Profile | HumanTest',description:'Unlock a six-test recreational scorecard and share your profile.',noindex:true},
 sharedResult:{path:'/shared-result/',title:'Shared Test Result | HumanTest',description:'View a player’s shared HumanTest game score and challenge yourself.',noindex:true},
 leaderboard:{path:'/leaderboard/',title:'Leaderboard | HumanTest',description:'Compare best scores for six HumanTest challenges.',noindex:true},
 dashboard:{path:'/dashboard/',title:'Your Performance Dashboard | HumanTest',description:'Review your local HumanTest scores, personal bests and recent attempts.',noindex:true}
};
export const routePath=id=>pages[id]?.path||'/';
export const routeForPath=path=>Object.keys(pages).find(id=>pages[id].path.replace(/\/$/,'')===path.replace(/\/$/,''))||'home';
export function updateMetadata(route){const p=pages[route]||pages.home;document.title=p.title;const origin=document.querySelector('meta[name="site-origin"]')?.content||location.origin;const url=new URL(p.path,origin).href;for(const [selector,value,attr] of [['meta[name="description"]',p.description,'content'],['link[rel="canonical"]',url,'href'],['meta[name="robots"]',(p.noindex||document.querySelector('meta[name="site-indexing"]')?.content==='disabled')?'noindex,follow':'index,follow','content'],['meta[property="og:title"]',p.title,'content'],['meta[property="og:description"]',p.description,'content'],['meta[property="og:url"]',url,'content']])document.querySelector(selector)?.setAttribute(attr,value);const json=document.getElementById('site-structured-data');if(json)json.textContent=JSON.stringify(structuredData(route,origin));}
export function structuredData(route,origin){
 const p=pages[route]||pages.home;
 const url=new URL(p.path,origin).href;
 const site={'@type':'WebSite',name:'HumanTest',url:origin+'/'};
 const tests=Object.values(pages).filter(page=>page.measure);
 const data={'@context':'https://schema.org','@type':'WebPage',name:p.title,url,description:p.description,inLanguage:'en',isPartOf:site};
 if(route==='home'){
  delete data.isPartOf;
  Object.assign(data,site,{hasPart:tests.map(test=>({
   '@type':'WebPage',name:test.title.split(' – ')[0],url:new URL(test.path,origin).href
  }))});
 }else if(p.measure){
  data.breadcrumb={'@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:site.name,item:site.url},
   {'@type':'ListItem',position:2,name:p.title.split(' – ')[0],item:url}
  ]};
 }
 return data;
}
