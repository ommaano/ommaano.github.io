(function(){var f=document.querySelector('.news-filter');if(!f)return;
var b=[].slice.call(f.querySelectorAll('button')),rows=[].slice.call(document.querySelectorAll('.news-row'));
b.forEach(function(x){x.addEventListener('click',function(){var t=x.dataset.topic;
b.forEach(function(y){y.setAttribute('aria-pressed',String(y===x));});
rows.forEach(function(r){r.hidden=!(t==='all'||r.dataset.topic===t);});});});})();
