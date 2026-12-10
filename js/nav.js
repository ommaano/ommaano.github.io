/* Page switching without a full reload, so the music player keeps playing.
   Clicking a link to another page of this site fetches that page and swaps in its
   content; the player (outside .file) is never touched. If anything goes wrong,
   the browser just loads the page the normal way. */
(function(){
if(!window.fetch||!window.DOMParser||!history.pushState||!document.querySelector('.file'))return;
var SKIP=/(?:^|\/)js\/(?:nav|player-yt)\.js$/;
var here=location.pathname+location.search,seq=0;

function isPage(u){return u.origin===location.origin&&/(?:\.html|\/)$/.test(u.pathname);}

document.addEventListener('click',function(e){
 if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 var a=e.target.closest&&e.target.closest('a[href]');
 if(!a||(a.target&&a.target!=='_self')||a.hasAttribute('download'))return;
 var u=new URL(a.href,location.href);if(!isPage(u))return;
 if(u.pathname+u.search===here&&u.hash)return; /* a link within this page */
 e.preventDefault();go(u,true);
});
window.addEventListener('popstate',function(){
 if(location.pathname+location.search===here)return; /* only the #hash changed */
 go(new URL(location.href),false);
});

/* bring the stylesheets (css/...) in line with the new page, in its order */
function styles(doc){
 var sel='link[rel=stylesheet][href^="css/"]',want=[].map.call(doc.querySelectorAll(sel),function(l){return l.getAttribute('href');});
 var have={};[].forEach.call(document.querySelectorAll(sel),function(l){have[l.getAttribute('href')]=l;});
 var waits=[];
 want.forEach(function(h,i){if(have[h])return;
  var l=document.createElement('link');l.rel='stylesheet';l.href=h;
  var next=null;for(var j=i+1;j<want.length&&!next;j++)next=have[want[j]]||null;
  if(next)next.parentNode.insertBefore(l,next);else document.head.appendChild(l);
  have[h]=l;waits.push(new Promise(function(ok){l.onload=l.onerror=ok;}));});
 return Promise.all(waits).then(function(){
  Object.keys(have).forEach(function(h){if(want.indexOf(h)<0)have[h].remove();});});
}

/* run the new page's own scripts, one after another, as a normal load would */
function scripts(doc){
 var list=[].filter.call(doc.body.querySelectorAll('script'),function(s){
  return !s.closest('.file')&&!(s.src&&SKIP.test(s.getAttribute('src')));});
 [].forEach.call(document.body.querySelectorAll('script[data-nav]'),function(s){s.remove();});
 return list.reduce(function(p,old){return p.then(function(){return new Promise(function(ok){
  var s=document.createElement('script');s.setAttribute('data-nav','');
  if(old.src){s.src=old.getAttribute('src');s.onload=s.onerror=function(){ok();};}
  else s.textContent=old.textContent;
  document.body.appendChild(s);if(!old.src)ok();});});},Promise.resolve());
}

function go(u,push){
 var my=++seq;document.documentElement.classList.add('nav-busy');
 fetch(u.pathname+u.search,{credentials:'same-origin'})
 .then(function(r){if(!r.ok||!/html/.test(r.headers.get('content-type')||''))throw new Error('page');return r.text();})
 .then(function(html){if(my!==seq)return;
  var doc=new DOMParser().parseFromString(html,'text/html'),nf=doc.querySelector('.file'),of=document.querySelector('.file');
  if(!nf||!of)throw new Error('layout');
  return styles(doc).then(function(){if(my!==seq)return;
   if(push)history.pushState({},'',u.href);
   here=location.pathname+location.search;
   document.title=doc.title;document.body.className=doc.body.className;
   of.replaceWith(document.importNode(nf,true));
   window.__omSoftNav=true;
   var t=u.hash&&document.getElementById(decodeURIComponent(u.hash.slice(1)));
   if(t)t.scrollIntoView();else scrollTo({top:0,left:0,behavior:'instant'});
   var m=document.getElementById('main');
   if(m){if(!m.hasAttribute('tabindex'))m.setAttribute('tabindex','-1');m.focus({preventScroll:true});}
   return scripts(doc);});})
 .then(function(){if(my===seq)document.documentElement.classList.remove('nav-busy');})
 .catch(function(){if(my===seq)location.assign(u.href);});
}
})();
