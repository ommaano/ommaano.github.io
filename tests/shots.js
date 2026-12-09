/* node tests/shots.js [outDir] — full-page screenshots of every page at three sizes; prints page errors */
const {chromium,devices}=require('playwright');const {startServer,PAGES}=require('./helpers');
const OUT=(process.argv[2]||'/tmp/claude-0/s/764268800949/scratchpad/qa/nb/final/').replace(/\/?$/,'/');
require('fs').mkdirSync(OUT,{recursive:true});
(async()=>{const s=await startServer();const b=await chromium.launch();let bad=0;
for(const [n,o] of [['desk',{viewport:{width:1440,height:900},deviceScaleFactor:1}],['ip13',{...devices['iPhone 13'],deviceScaleFactor:1}],['ipse',{...devices['iPhone SE'],deviceScaleFactor:1}]]){
  const c=await b.newContext(o);await c.addInitScript(()=>{try{sessionStorage.setItem('om-intro','1')}catch(e){}});
  for(const p of PAGES){const pg=await c.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
    await pg.goto(s.url+p);await pg.evaluate(()=>document.fonts.ready);await pg.evaluate(async()=>{await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))});await pg.waitForTimeout(300);
    const ov=await pg.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth);
    await pg.screenshot({path:OUT+p.replace('.html','')+'_'+n+'.png',fullPage:true});
    if(errs.length||ov){bad++;console.log(n,p,errs,ov?'OVERFLOW':'');}await pg.close();}
  await c.close();}
console.log(bad?'problems: '+bad:'all pages clean');await b.close();await s.close();})();
