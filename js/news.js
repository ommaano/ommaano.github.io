/* Shows the headlines saved in data/news.json (updated daily by scripts/fetch-news.mjs) and the topic filter. */
(function(){
  var list=document.querySelector('.news-list');if(!list)return;
  var note=document.querySelector('.news-status'),foot=document.querySelector('.news-updated');
  var home=list.hasAttribute('data-home'),fmt=function(d){return new Date(d).toLocaleDateString('en-ZA',{day:'numeric',month:'short',year:'numeric'});};
  function row(i){var li=document.createElement('li');li.className='news-row';li.dataset.topic=i.topic;
    var a=document.createElement('a');a.href=i.link;a.target='_blank';a.rel='noopener';
    var m=document.createElement('span');m.className='nr-meta';
    var b=document.createElement('span');b.className='badge';b.textContent=i.topic;
    var s=document.createElement('span');s.className='nr-src';s.textContent=i.source;
    var t=document.createElement('time');t.className='nr-date';t.dateTime=i.date;t.textContent=fmt(i.date);
    m.append(b,s,t);var h=document.createElement('span');h.className='nr-title';h.textContent=i.title;
    var g=document.createElement('span');g.className='nr-go';g.setAttribute('aria-hidden','true');g.textContent='↗';
    a.append(m,h,g);li.append(a);return li;}
  function pick(items){if(!home)return items;var out=[],seen={};
    items.forEach(function(i){if(out.length<3&&!seen[i.topic]){seen[i.topic]=1;out.push(i);}});
    items.forEach(function(i){if(out.length<3&&out.indexOf(i)<0)out.push(i);});return out;}
  fetch('data/news.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){
    var items=(d&&d.items||[]).filter(function(i){return /^https:\/\//.test(i.link);});if(!items.length)throw 0;
    list.replaceChildren.apply(list,pick(items).map(row));if(note)note.hidden=true;
    if(foot&&d.updated)foot.textContent='> Updated '+fmt(d.updated);filter();
  }).catch(function(){});
  function filter(){var f=document.querySelector('.news-filter');if(!f)return;
    var b=[].slice.call(f.querySelectorAll('button')),rows=[].slice.call(list.querySelectorAll('.news-row'));
    var cur=f.querySelector('[aria-pressed=true]');var t=cur?cur.dataset.topic:'all';
    rows.forEach(function(r){r.hidden=!(t==='all'||r.dataset.topic===t);});
    b.forEach(function(x){x.onclick=function(){b.forEach(function(y){y.setAttribute('aria-pressed',String(y===x));});filter();};});}
  filter();
})();
