(function(){
  var btns=[].slice.call(document.querySelectorAll('.g-open')),dlg=document.querySelector('.g-view');
  if(!dlg||!btns.length||!dlg.showModal)return;
  var img=dlg.querySelector('.gv-img'),ttl=dlg.querySelector('.gv-title'),cur=0,opener=null;
  function show(i){cur=(i+btns.length)%btns.length;var b=btns[cur];img.src=b.dataset.full;img.alt=b.querySelector('img').alt;ttl.textContent=b.dataset.title+' ('+(cur+1)+'/'+btns.length+')';}
  btns.forEach(function(b,i){b.addEventListener('click',function(){opener=b;show(i);dlg.showModal();});});
  dlg.querySelector('.gv-x').addEventListener('click',function(){dlg.close();});
  dlg.querySelector('.gv-prev').addEventListener('click',function(){show(cur-1);});
  dlg.querySelector('.gv-next').addEventListener('click',function(){show(cur+1);});
  dlg.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1);});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close();});
  dlg.addEventListener('close',function(){if(opener)opener.focus();});
})();
