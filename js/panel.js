/* Panel: light / dark / auto. Saved on this device only. */
(function(){
  var root=document.documentElement, KEY='om-panel';
  var sw=document.querySelector('.panel-sw'); if(!sw) return;
  var btns=[].slice.call(sw.querySelectorAll('button[data-panel]'));
  function set(v){root.setAttribute('data-panel',v);
    btns.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.panel===v));});}
  set(root.getAttribute('data-panel')||'auto');
  btns.forEach(function(b){b.addEventListener('click',function(){
    set(b.dataset.panel); try{localStorage.setItem(KEY,b.dataset.panel);}catch(e){}
  });});
  sw.hidden=false;
})();
