/* Types the title-card lines in once per visit. Text is in the HTML, so it reads fine without JS. */
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  try{if(sessionStorage.getItem('om-hud'))return;sessionStorage.setItem('om-hud','1');}catch(e){}
  var lines=[].slice.call(document.querySelectorAll('.hud .ty'));if(!lines.length)return;
  var store=lines.map(function(l){var nodes=[];(function walk(n){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){nodes.push([c,c.textContent]);c.textContent='';}else walk(c);});})(l);return nodes;});
  lines.forEach(function(l){l.style.visibility='hidden';});
  var li=0;
  function nextLine(){if(li>=lines.length)return;var l=lines[li],nodes=store[li];l.style.visibility='';l.classList.add('typing');var ni=0,ci=0;
    (function tick(){if(ni>=nodes.length){l.classList.remove('typing');li++;setTimeout(nextLine,90);return;}
      var n=nodes[ni];ci++;n[0].textContent=n[1].slice(0,ci);if(ci>=n[1].length){ni++;ci=0;}setTimeout(tick,22);})();}
  nextLine();
})();
