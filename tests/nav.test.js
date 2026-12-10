const {test,before,after}=require('node:test');const assert=require('node:assert');const {chromium}=require('playwright');
const {startServer,openPage}=require('./helpers');
let srv,browser;before(async()=>{srv=await startServer();browser=await chromium.launch();});after(async()=>{await browser.close();await srv.close();});
// The same stand-in for YouTube's IFrame API as player.test.js; counts pauses.
const fake=`window.__pauses=0;window.YT={Player:function(id,o){var s=this,st=-1,i=0,list=['a','b'];
 s.setVolume=function(){};s.getVideoData=function(){return {title:'Song '+(i+1)};};s.getPlaylistIndex=function(){return i;};s.getPlaylist=function(){return list;};
 s.getPlayerState=function(){return st;};s.pauseVideo=function(){window.__pauses++;st=2;o.events.onStateChange({data:2});};
 s.playVideo=function(){st=1;o.events.onStateChange({data:1});};s.nextVideo=function(){};s.previousVideo=function(){};
 setTimeout(function(){o.events.onReady();},10);}};setTimeout(function(){window.onYouTubeIframeAPIReady();},0);`;
async function open(path='index.html',opts){const r=await openPage(browser,srv.url+path,opts);
  await r.page.route('https://www.youtube.com/iframe_api',x=>x.fulfill({contentType:'text/javascript',body:fake}));return r;}
async function startMusic(page){await page.click('.p-play2');await page.waitForFunction(()=>document.querySelector('.p-play').getAttribute('aria-pressed')==='true');
  await page.evaluate(()=>{document.querySelector('.player').__same=1;});}
const still=page=>page.evaluate(()=>({same:document.querySelector('.player').__same===1,on:document.querySelector('.p-play').getAttribute('aria-pressed'),pauses:window.__pauses}));
async function tab(page,href){await page.click(href==='index.html'?'.logo-link':`.topnav a[href="${href}"]`);await page.waitForURL('**/'+href);
  await page.waitForFunction(()=>!document.documentElement.classList.contains('nav-busy'));}

test('folding the player while music plays keeps it playing, as a video-only mini player',async()=>{const {page,ctx,errors}=await open();
  await startMusic(page);await page.click('.p-min');
  const r=await page.evaluate(()=>{const p=document.querySelector('.player'),b=document.querySelector('.p-screen').getBoundingClientRect(),k=document.querySelector('.p-keys');
    return {min:p.classList.contains('min'),mini:p.classList.contains('mini'),w:b.width,h:b.height,keys:getComputedStyle(k).display};});
  assert.ok(r.min&&r.mini,'folded to mini');assert.ok(r.w>=200&&r.h>=200,'video still visible '+JSON.stringify(r));assert.strictEqual(r.keys,'none');
  assert.deepStrictEqual(await still(page),{same:true,on:'true',pauses:0});
  await page.click('.p-min');assert.ok(!(await page.$eval('.player',e=>e.classList.contains('mini'))),'opens again');
  assert.deepStrictEqual(errors,[]);await ctx.close();});

test('folding with nothing playing gives the plain bar',async()=>{const {page,ctx}=await open();
  await page.click('.p-min');await page.click('.p-min');
  assert.ok(await page.$eval('.player',e=>e.classList.contains('min')&&!e.classList.contains('mini')));await ctx.close();});

test('switching pages keeps the same player playing, and Back works',async()=>{const {page,ctx,errors}=await open();
  await startMusic(page);await page.click('.p-min');
  for(const href of ['experience.html','network.html','certificates.html','projects.html','news.html','gallery.html','contact.html','index.html']){
    await tab(page,href);assert.deepStrictEqual(await still(page),{same:true,on:'true',pauses:0},href);
    if(href!=='index.html')assert.strictEqual(await page.$eval(`.topnav a[href="${href}"]`,a=>a.getAttribute('aria-current')),'page',href);}
  assert.strictEqual(await page.evaluate(()=>document.body.className),'is-cover');
  await page.goBack();await page.waitForURL('**/contact.html');await page.waitForFunction(()=>!document.documentElement.classList.contains('nav-busy'));
  assert.match(await page.title(),/contact/i);assert.deepStrictEqual(await still(page),{same:true,on:'true',pauses:0});
  assert.strictEqual(await page.evaluate(()=>document.body.className),'');
  assert.deepStrictEqual(errors,[]);await ctx.close();});

test('each page works after a switch: stylesheets, network map, gallery, news, theme switch',async()=>{const {page,ctx,errors}=await open();
  await tab(page,'experience.html');
  const css=await page.evaluate(()=>[...document.querySelectorAll('link[rel=stylesheet][href^="css/"]')].map(l=>l.getAttribute('href')));
  assert.ok(css.includes('css/pages.css')&&!css.includes('css/props.css'),css.join());assert.deepStrictEqual(css.slice(-2),['css/mono.css','css/logo.css']);
  await tab(page,'network.html');await page.click('.dev[data-dev=printer]');
  assert.strictEqual(await page.getAttribute('.dev[data-dev=printer]','aria-pressed'),'true');
  await tab(page,'gallery.html');await page.click('.g-open >> nth=0');assert.ok(await page.$eval('.g-view',d=>d.open));await page.keyboard.press('Escape');
  await tab(page,'news.html');assert.ok(await page.locator('main .news-row, main .news-status').count()>0);
  await page.click('.panel-sw button[data-panel=dark]');assert.strictEqual(await page.getAttribute('html','data-panel'),'dark');
  await tab(page,'index.html');assert.ok(await page.locator('.g-mini .g-open').count()>0);
  assert.deepStrictEqual(errors,[]);await ctx.close();});

test('links that are not pages of this site load normally',async()=>{const {page,ctx}=await open('contact.html');
  const ext=await page.$$eval('main a[href^="http"]',as=>as.map(a=>a.target));assert.ok(ext.length>0);
  await page.goto(srv.url+'index.html#news');assert.strictEqual(new URL(page.url()).hash,'#news');await ctx.close();});
