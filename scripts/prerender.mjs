import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {join} from 'node:path';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {App} from '../src/App.js';
import {pages,structuredData} from '../src/seo.js';
const origin=(process.env.SITE_URL||'https://www.humantest.io').replace(/\/$/,'');
const testMode=process.env.NOINDEX==='1'||(process.env.VERCEL_ENV
 ? process.env.VERCEL_ENV!=='production'
 : !process.env.SITE_URL);
const verification=process.env.GOOGLE_SITE_VERIFICATION?.trim();
if(!/^https:\/\/[^/]+$/.test(origin))throw new Error('SITE_URL must be a HTTPS origin');
const template=await readFile('dist/index.html','utf8');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
for(const [route,p] of Object.entries(pages)){
 const url=new URL(p.path,origin).href;
 const verifyTag=route==='home'&&!testMode&&verification
  ? `<meta name="google-site-verification" content="${esc(verification)}">` : '';
 const meta=`${verifyTag}<title>${esc(p.title)}</title><meta name="description" content="${esc(p.description)}"><meta name="robots" content="${(testMode||p.noindex)?'noindex,follow':'index,follow'}"><link rel="canonical" href="${esc(url)}"><meta name="site-origin" content="${esc(origin)}"><meta name="site-indexing" content="${testMode?'disabled':'enabled'}"><meta property="og:type" content="website"><meta property="og:site_name" content="HumanTest"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.description)}"><meta property="og:url" content="${esc(url)}"><meta name="twitter:card" content="summary"><script type="application/ld+json" id="site-structured-data">${JSON.stringify(structuredData(route,origin)).replaceAll('<','\\u003c')}</script>`;
 const markup=renderToString(React.createElement(App,{initialRoute:route}));
 const html=template.replace(/<title>.*?<\/title>/s,()=>meta).replace('<div id="root"></div>',()=>`<div id="root">${markup}</div>`);
 if(!html.includes(markup)||!html.includes(meta))throw Error('Template replacement failed for '+route);
 const dir=join('dist',p.path);await mkdir(dir,{recursive:true});await writeFile(join(dir,'index.html'),html);
}
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Object.values(pages).filter(p=>!testMode&&!p.noindex).map(p=>`  <url><loc>${esc(new URL(p.path,origin).href)}</loc></url>`).join('\n')+'\n</urlset>\n');
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\n`+(testMode?'':`Sitemap: ${origin}/sitemap.xml\n`));
console.log('Prerendered '+Object.keys(pages).length+' pages for '+origin);

// Public verification only. Serving ads requires a separate slot and enable flag.
const publisher=process.env.VITE_ADSENSE_CLIENT ||
 (!testMode && origin==='https://www.humantest.io' ? 'ca-pub-1834492975069076' : '');
if(publisher){
 if(!/^ca-pub-\d{16}$/.test(publisher))throw Error('Invalid AdSense publisher ID');
 await writeFile('dist/ads.txt','google.com, '+publisher.slice(3)+', DIRECT, f08c47fec0942fa0\n');
 const home=await readFile('dist/index.html','utf8');
 await writeFile('dist/index.html',home.replace('</head>','<meta name="google-adsense-account" content="'+publisher+'"></head>'));
}
