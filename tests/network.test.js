const {test,before,after}=require('node:test');const assert=require('node:assert');const {chromium}=require('playwright');
const {startServer,openPage}=require('./helpers');
let srv,browser;before(async()=>{srv=await startServer();browser=await chromium.launch();});after(async()=>{await browser.close();await srv.close();});
const open=o=>openPage(browser,srv.url+'network.html',o);
const T={internet:['Internet','','The outside world. The office reaches it through the router.','ping 8.8.8.8','If the router answers but this doesn’t, call the internet provider.'],
router:['Router','192.168.1.1','Connects the office to the internet and hands out addresses to the PCs.','ping 192.168.1.1','No reply? Check the cable, then the switch.'],
switch:['Switch','192.168.1.2','Connects every wired device in the office so they can talk to each other.','ping 192.168.1.2','Check the port lights first. A dark port means a cable or port fault.'],
pcs:['Office PCs','DHCP','Get their address automatically from the router.','ipconfig /all','An address starting 169.254 means the PC didn’t get one from the router.'],
printer:['Printer','192.168.1.20','Shared by everyone. A fixed address means the PCs can always find it.','ping 192.168.1.20','Answers but won’t print? Check the queue and the driver.'],
server:['File server','192.168.1.10','Holds the shared folders and the backups.','ping 192.168.1.10','Then open \\\\192.168.1.10 in File Explorer.'],
ap:['Access point','192.168.1.3','Gives laptops and phones Wi-Fi on the same network.','ping 192.168.1.3','Wi-Fi connected but no internet? Test the router next.'],
wireless:['Wireless','laptops, phones','Laptops and phones on Wi-Fi get their addresses from the router too.','ipconfig','Forget the network and join again before anything else.']};
const card=p=>p.evaluate(()=>['.dev-name','.dev-ip','.dev-what','.dev-cmd','.dev-tip'].map(s=>document.querySelector('.dev-card '+s).textContent.trim()));
const pressed=p=>p.$$eval('.dev[aria-pressed=true]',b=>b.map(x=>x.dataset.dev));
test('title and intro',async()=>{const {page,ctx,errors}=await open();
  assert.strictEqual((await page.textContent('h1')).trim(),'How an office network fits together');
  assert.strictEqual((await page.textContent('.page-lede')).trim(),'A study model based on what I’m learning for Network+. It isn’t a map of a real company.');
  assert.deepStrictEqual(await page.$$eval('.paper .hand',h=>h.map(x=>x.textContent.trim())),['Click any device.']);assert.deepStrictEqual(errors,[]);await ctx.close();});
test('router is selected first',async()=>{const {page,ctx}=await open();assert.deepStrictEqual(await pressed(page),['router']);assert.deepStrictEqual(await card(page),T.router);await ctx.close();});
test('clicking a device swaps the card',async()=>{const {page,ctx}=await open();assert.strictEqual(await page.locator('.dev').count(),8);
  for(const id of Object.keys(T)){await page.click(`.dev[data-dev=${id}]`);assert.deepStrictEqual(await pressed(page),[id]);assert.deepStrictEqual(await card(page),T[id],id);
    assert.strictEqual(await page.$eval('.dev-ip',e=>e.hidden),id==='internet',id+' ip hidden');}await ctx.close();});
test('keyboard works',async()=>{const {page,ctx}=await open();await page.focus('.dev[data-dev=switch]');await page.keyboard.press('Enter');
  assert.strictEqual((await card(page))[0],'Switch');
  await page.keyboard.press('Tab');const oc=await page.evaluate(()=>getComputedStyle(document.activeElement).outlineColor);assert.strictEqual(oc,'rgb(75, 96, 127)');await ctx.close();});
test('selected device turns slate',async()=>{const {page,ctx}=await open();assert.strictEqual(await page.$eval('.dev[aria-pressed=true]',e=>getComputedStyle(e).backgroundColor),'rgb(75, 96, 127)');await ctx.close();});
test('phone layout',async()=>{for(const w of [390,360]){const {page,ctx}=await open({width:w,height:800});
  const r=await page.evaluate(()=>{const L=['pcs','printer','server','ap'].map(i=>Math.round(document.querySelector(`.dev[data-dev=${i}]`).getBoundingClientRect().left));return {cols:new Set(L).size,cardTop:document.querySelector('.dev-card').getBoundingClientRect().top,diaBottom:document.querySelector('.diagram').getBoundingClientRect().bottom,ov:document.documentElement.scrollWidth<=document.documentElement.clientWidth};});
  assert.strictEqual(r.cols,2,'2 columns @'+w);assert.ok(r.cardTop>r.diaBottom,'card under @'+w);assert.ok(r.ov,'no overflow @'+w);await ctx.close();}});
test('desktop: card beside the diagram',async()=>{const {page,ctx}=await open();const r=await page.evaluate(()=>({c:document.querySelector('.dev-card').getBoundingClientRect().left,d:document.querySelector('.diagram').getBoundingClientRect().right}));assert.ok(r.c>r.d);await ctx.close();});
test('works without JS',async()=>{const {page,ctx}=await open({js:false});assert.strictEqual((await card(page))[0],'Router');await ctx.close();});
