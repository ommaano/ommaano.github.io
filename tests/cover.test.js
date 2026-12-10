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
test('profile photo',async()=>{const {page,ctx}=await openPage(browser,srv.url+'index.html');
  const r=await page.evaluate(async()=>{const i=document.querySelector('img[src*="omphile-"]');await i.decode().catch(()=>{});return {w:i.naturalWidth,alt:i.alt};});
  assert.ok(r.w>0);assert.strictEqual(r.alt,'Omphile Maano in graduation clothes');await ctx.close();});
test('skill chips',async()=>{for(const w of [1440,390]){const {page,ctx}=await openPage(browser,srv.url+'index.html',{width:w,height:900});
  const txt=await page.$$eval('.chips>.chip',t=>t.map(x=>x.textContent.trim()));
  assert.deepStrictEqual(txt,['Windows setup','Printer drivers','LAN faults','Backups and inventory'],'@'+w);await ctx.close();}});
test('HUD title card shows the real details, also without JS',async()=>{for(const js of [true,false]){const {page,ctx}=await openPage(browser,srv.url+'index.html',{js});
  if(js)await page.waitForFunction(()=>!document.querySelector('.hud .typing')&&document.querySelector('.hud').textContent.includes('2026'),null,{timeout:10000});
  const t=(await page.textContent('.hud')).replace(/\s+/g,' ');
  for(const s of ['Omphile Maano','IT support','networking','printers','Johannesburg','studying A+ / Network+','junior IT roles'])assert.ok(t.includes(s),s+' js='+js);await ctx.close();}});
test('intro plays only on a first desktop visit to the cover',async()=>{
  const req=async(u,o)=>{const {requests,page,ctx}=await openPage(browser,srv.url+u,o);await page.waitForTimeout(800);const hit=requests.some(x=>/intro\/intro\.js/.test(x));await ctx.close();return hit;};
  assert.strictEqual(await req('index.html',{seenIntro:false}),true,'desktop first visit');
  assert.strictEqual(await req('index.html',{seenIntro:true}),false,'already seen');
  assert.strictEqual(await req('index.html',{seenIntro:false,device:devices['iPhone 13']}),false,'phone');
  assert.strictEqual(await req('network.html',{seenIntro:false}),false,'other page');});
test('no contact details in source',async()=>{
  const src=fs.readFileSync(path.join(__dirname,'../js/ct.js'),'utf8');const arrs=[...src.matchAll(/d\(\[([\d,]+)\]\)/g)].map(m=>String.fromCharCode(...m[1].split(',').map(n=>+n^23)));
  assert.strictEqual(arrs.length,3);const [email,tel]=arrs;assert.match(email,/@/);const digits=tel.replace(/\D/g,'').slice(-9);
  const files=[...PAGES,...fs.readdirSync(path.join(__dirname,'../css')).map(f=>'css/'+f),...fs.readdirSync(path.join(__dirname,'../js')).map(f=>'js/'+f),'intro/intro.js'];
  for(const f of files){const txt=await (await fetch(srv.url+f)).text();assert.ok(!txt.includes(email),f+' has email');assert.ok(!txt.replace(/\D/g,'').includes(digits),f+' has phone');}});
