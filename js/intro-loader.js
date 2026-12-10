/* the Windows intro: computers only, cover only, once per visit, loaded only when it runs */
{
const R=document.documentElement,rp=document.getElementById('replayIntro');
const PC=matchMedia('(hover:hover) and (pointer:fine)').matches&&Math.min(screen.width,screen.height)>=700;
const load=()=>window.__omIntroJob||(window.__omIntroJob=new Promise((ok,no)=>{
 const c=document.createElement('link');c.rel='stylesheet';c.href='intro/intro.css';
 c.onload=()=>{const s=document.createElement('script');s.src='intro/intro.js';s.onload=ok;s.onerror=no;document.body.appendChild(s);};
 c.onerror=no;document.head.appendChild(c);}));
if(PC&&rp){
 rp.hidden=false;
 rp.addEventListener('click',()=>{window.__omIntroManual=true;rp.disabled=true;load().then(()=>{window.playIntro&&window.playIntro();}).catch(()=>{}).finally(()=>{rp.disabled=false;});});
 let seen=false;try{seen=sessionStorage.getItem('om-intro')==='1';}catch(e){}
 if(!seen&&!location.hash&&!window.__omSoftNav){
  R.classList.add('intro-wait');
  const done=()=>R.classList.remove('intro-wait');
  load().then(done,done);setTimeout(done,6000);
 }
}
}
