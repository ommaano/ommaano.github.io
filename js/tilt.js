/* Gentle 3D tilt for windows on desktop mice only; off for reduced motion. */
(function(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  document.querySelectorAll('.win').forEach(function(el){
    if(el.classList.contains('tilt'))return;
    el.classList.add('tilt');
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.setProperty('--ry',(x*5).toFixed(2)+'deg');el.style.setProperty('--rx',(-y*5).toFixed(2)+'deg');});
    el.addEventListener('pointerleave',function(){el.style.setProperty('--ry','0deg');el.style.setProperty('--rx','0deg');});
  });
})();
