const {startServer}=require('./server');
const PAGES=['index.html','experience.html','network.html','certificates.html','projects.html','news.html','gallery.html','contact.html'];
async function openPage(browser,url,{width=1440,height=900,seenIntro=true,reducedMotion=false,js=true,device=null}={}){
  const ctx=await browser.newContext(device?{...device,javaScriptEnabled:js,reducedMotion:reducedMotion?'reduce':'no-preference'}:{viewport:{width,height},javaScriptEnabled:js,reducedMotion:reducedMotion?'reduce':'no-preference'});
  if(seenIntro)await ctx.addInitScript(()=>{try{sessionStorage.setItem('om-intro','1')}catch(e){}});
  const page=await ctx.newPage();const errors=[];const requests=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error'&&!/fonts\.(googleapis|gstatic)/.test(m.text()+' '+(m.location().url||'')))errors.push(m.text()+' @'+(m.location().url||''))});
  page.on('request',r=>requests.push(r.url()));
  await page.goto(url,{waitUntil:'load'});
  return {page,errors,requests,ctx};
}
module.exports={startServer,openPage,PAGES};
