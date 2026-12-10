const {test,before,after}=require('node:test');const assert=require('node:assert');const {chromium}=require('playwright');
const {startServer,openPage}=require('./helpers');
let srv,browser,mod;before(async()=>{mod=await import('../scripts/fetch-news.mjs');srv=await startServer();browser=await chromium.launch();});after(async()=>{await browser.close();await srv.close();});
const NOW=new Date('2026-12-10T08:00:00Z');
const RSS=`<?xml version="1.0"?><rss><channel><title>X</title>
<item><title><![CDATA[Router flaw &amp; fix]]></title><link>https://a.example/1?utm=x</link><pubDate>Tue, 09 Dec 2026 10:00:00 +0000</pubDate></item>
<item><title>Old story</title><link>https://a.example/old</link><pubDate>Mon, 01 Sep 2026 10:00:00 +0000</pubDate></item>
<item><title>Windows 11 update breaks printing</title><link>https://a.example/2</link><pubDate>Wed, 10 Dec 2026 06:00:00 +0000</pubDate></item>
<item><title>Bad link</title><link>javascript:alert(1)</link><pubDate>Wed, 10 Dec 2026 06:00:00 +0000</pubDate></item>
</channel></rss>`;
const ATOM=`<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>Fibre outage in Gauteng</title><link rel="alternate" href="https://b.example/f"/><updated>2026-12-08T12:00:00Z</updated></entry>
<entry><title>Celebrity news</title><link href="https://b.example/c"/><updated>2026-12-08T12:00:00Z</updated></entry></feed>`;
test('parses RSS and Atom, keeps only safe links',()=>{
  const r=mod.parseFeed(RSS);assert.deepStrictEqual(r.map(i=>i.title),['Router flaw & fix','Old story','Windows 11 update breaks printing']);
  const a=mod.parseFeed(ATOM);assert.strictEqual(a[0].link,'https://b.example/f');});
test('builds topics, filters by keyword and age, drops duplicates, survives a broken feed',async()=>{
  const feeds=[{name:'A',url:'u1',topic:'security'},{name:'A',url:'u1',topic:'windows',match:'\\bwindows\\b'},{name:'B',url:'u2',topic:'networking',match:'\\bfibre\\b'},{name:'Down',url:'u3',topic:'security'}];
  const src={u1:RSS,u2:ATOM};const {items,report}=await mod.build(feeds,async u=>{if(!src[u])throw new Error('HTTP 503');return src[u];},NOW);
  assert.deepStrictEqual(items.map(i=>[i.topic,i.title]),[['security','Windows 11 update breaks printing'],['security','Router flaw & fix'],['networking','Fibre outage in Gauteng']]);
  assert.ok(report.some(l=>l.startsWith('FAIL Down')));});
const DATA={updated:'2026-12-10T04:20:00Z',items:[
 {topic:'security',source:'Sec',title:'S1',link:'https://s.example/1',date:'2026-12-10T03:00:00Z'},
 {topic:'security',source:'Sec',title:'S2',link:'https://s.example/2',date:'2026-12-10T02:00:00Z'},
 {topic:'windows',source:'Win',title:'W1',link:'https://w.example/1',date:'2026-12-09T03:00:00Z'},
 {topic:'networking',source:'Net',title:'N1',link:'https://n.example/1',date:'2026-12-08T03:00:00Z'},
 {topic:'networking',source:'Net',title:'<img src=x onerror=alert(1)>',link:'https://n.example/2',date:'2026-12-07T03:00:00Z'}]};
async function withData(p,data){const {page,ctx,errors}=await openPage(browser,srv.url+p,{});await page.route('**/data/news.json',r=>r.fulfill({json:data}));await page.reload();await page.waitForTimeout(300);return {page,ctx,errors};}
test('news page lists headlines, filters, and shows text safely',async()=>{const {page,ctx,errors}=await withData('news.html',DATA);
  assert.strictEqual(await page.locator('.news-row').count(),5);assert.ok(await page.locator('.news-status').isHidden());
  assert.strictEqual(await page.locator('img[src=x]').count(),0);assert.match(await page.textContent('.news-updated'),/Updated 10 Dec 2026/);
  await page.click('.news-filter [data-topic=windows]');assert.deepStrictEqual(await page.$$eval('.news-row:not([hidden]) .nr-title',e=>e.map(x=>x.textContent)),['W1']);
  assert.strictEqual(await page.getAttribute('.news-row a','target'),'_blank');assert.deepStrictEqual(errors,[]);await ctx.close();});
test('home widget shows one headline per topic',async()=>{const {page,ctx}=await withData('index.html',DATA);
  assert.deepStrictEqual(await page.$$eval('.news-row .nr-title',e=>e.map(x=>x.textContent)),['S1','W1','N1']);await ctx.close();});
test('with no headlines yet, the page says so',async()=>{const {page,ctx}=await withData('news.html',{updated:null,items:[]});
  assert.strictEqual(await page.locator('.news-row').count(),0);assert.ok(await page.locator('.news-status').isVisible());await ctx.close();});
