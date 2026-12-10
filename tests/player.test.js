const {test,before,after}=require('node:test');const assert=require('node:assert');const {chromium}=require('playwright');
const {startServer,openPage}=require('./helpers');
let srv,browser;before(async()=>{srv=await startServer();browser=await chromium.launch();});after(async()=>{await browser.close();await srv.close();});
// A stand-in for YouTube's IFrame API, so the player logic can be tested without the network.
const fake=mode=>`window.YT={Player:function(id,o){var s=this,st=-1,i=0,list=${mode==='bad'?'[]':"['a','b']"};window.__yt=o;
 s.setVolume=function(){};s.getVideoData=function(){return {title:list.length?'Song '+(i+1):''};};s.getPlaylistIndex=function(){return i;};s.getPlaylist=function(){return list;};
 s.getPlayerState=function(){return st;};s.pauseVideo=function(){st=2;o.events.onStateChange({data:2});};
 s.playVideo=function(){if(!list.length){o.events.onError({data:2});return;}st=1;o.events.onStateChange({data:1});};
 s.nextVideo=function(){i=(i+1)%Math.max(list.length,1);s.playVideo();};s.previousVideo=function(){};
 setTimeout(function(){o.events.onReady();},10);}};setTimeout(function(){window.onYouTubeIframeAPIReady();},0);`;
async function open(mode){const {page,ctx,errors,requests}=await openPage(browser,srv.url+'index.html');
  await page.route('https://www.youtube.com/iframe_api',r=>r.fulfill({contentType:'text/javascript',body:fake(mode)}));return {page,ctx,errors,requests};}
test('pressing play opens the player and plays the playlist',async()=>{const {page,ctx,errors}=await open('ok');
  await page.click('.p-play2');await page.waitForTimeout(200);
  assert.ok(!(await page.$eval('.player',e=>e.classList.contains('min'))),'opened');
  assert.strictEqual(await page.getAttribute('.p-play','aria-pressed'),'true');
  assert.strictEqual(await page.evaluate(()=>window.__yt.playerVars.list),'PLQHG7EqynEnM');
  assert.strictEqual(await page.evaluate(()=>window.__yt.host),'https://www.youtube-nocookie.com');
  assert.strictEqual((await page.textContent('.p-title')).trim(),'Song 1');
  const box=await page.$eval('.p-screen',e=>e.getBoundingClientRect());assert.ok(box.width>=200&&box.height>=200,'video visible '+JSON.stringify(box));
  assert.deepStrictEqual(errors,[]);await ctx.close();});
test('a playlist YouTube cannot find shows a clear message',async()=>{const {page,ctx}=await open('bad');
  await page.click('.p-play2');await page.waitForTimeout(200);
  assert.strictEqual((await page.textContent('.p-title')).trim(),'Couldn’t load the playlist');
  assert.strictEqual(await page.getAttribute('.p-play','aria-pressed'),'false');await ctx.close();});
