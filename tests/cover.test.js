const {test,before,after}=require('node:test');const assert=require('node:assert');
const fs=require('fs'),path=require('path');const {chromium,devices}=require('playwright');
const {startServer,openPage,PAGES}=require('./helpers');
let srv,browser;
before(async()=>{srv=await startServer();browser=await chromium.launch();});
after(async()=>{await browser.close();await srv.close();});

test('hero copy',async()=>{const {page,ctx}=await openPage(browser,srv.url+'index.html');
  assert.strictEqual((await page.textContent('h1')).trim(),'I fix the PC, network and printer problems that stop people working.');
  assert.strictEqual((await page.textContent('.hero-lede')).trim().replace(/\s+/g,' '),'Two years of hands-on IT support at a label printing company in Krugersdorp. Now studying for CompTIA A+ and Network+.');
  assert.strictEqual((await page.textContent('.paper .btn-cta')).trim(),'Get in touch');assert.strictEqual(await page.getAttribute('.paper .btn-cta','href'),'contact.html');await ctx.close();});
test('graduation photo',async()=>{const {page,ctx}=await openPage(browser,srv.url+'index.html');
  const r=await page.evaluate(async()=>{const i=document.querySelector('.photo img');await i.decode().catch(()=>{});return {src:i.currentSrc,w:i.naturalWidth,tape:!!i.closest('.photo').querySelector('.tape'),note:document.querySelector('.photo .hand')?.textContent.trim(),notes:document.querySelectorAll('.paper .hand').length};});
  assert.match(r.src,/omphile-/);assert.ok(r.w>0);assert.ok(r.tape);assert.strictEqual(r.note,'That’s me at graduation.');assert.strictEqual(r.notes,1);await ctx.close();});
test('cable labels',async()=>{for(const w of [1440,390]){const {page,ctx}=await openPage(browser,srv.url+'index.html',{width:w,height:900});
  const r=await page.$$eval('.cable .tag',t=>({txt:t.map(x=>x.textContent.trim()),rows:new Set(t.map(x=>x.closest('li').offsetTop)).size}));
  assert.deepStrictEqual(r.txt,['Windows setup','Printer drivers','LAN faults','Backups and inventory']);
  if(w===390)assert.strictEqual(r.rows,2,'two rows on phone');await ctx.close();}});
test('photo is straight on phones',async()=>{const {page,ctx}=await openPage(browser,srv.url+'index.html',{width:390,height:800});
  assert.strictEqual(await page.$eval('.photo',e=>getComputedStyle(e).transform),'none');await ctx.close();});
test('intro plays only on a first desktop visit to the cover',async()=>{
  const req=async(u,o)=>{const {requests,page,ctx}=await openPage(browser,srv.url+u,o);await page.waitForTimeout(800);const hit=requests.some(x=>/intro\/intro\.js/.test(x));await ctx.close();return hit;};
  assert.strictEqual(await req('index.html',{seenIntro:false}),true,'desktop first visit');
  assert.strictEqual(await req('index.html',{seenIntro:true}),false,'already seen');
  assert.strictEqual(await req('index.html',{seenIntro:false,device:devices['iPhone 13']}),false,'phone');
  assert.strictEqual(await req('network.html',{seenIntro:false}),false,'other page');});
test('no contact details in source',async()=>{
  const src=fs.readFileSync(path.join(__dirname,'../js/ct.js'),'utf8');const arrs=[...src.matchAll(/d\(\[([\d,]+)\]\)/g)].map(m=>String.fromCharCode(...m[1].split(',').map(n=>+n^23)));
  assert.strictEqual(arrs.length,3);const [email,tel]=arrs;assert.match(email,/@/);const digits=tel.replace(/\D/g,'').slice(-9);
  const files=[...PAGES,'css/notebook.css',...fs.readdirSync(path.join(__dirname,'../js')).map(f=>'js/'+f),'intro/intro.js'];
  for(const f of files){const txt=await (await fetch(srv.url+f)).text();assert.ok(!txt.includes(email),f+' has email');assert.ok(!txt.replace(/\D/g,'').includes(digits),f+' has phone');}});
