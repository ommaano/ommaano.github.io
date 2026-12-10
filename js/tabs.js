/* on phones the tabs are a sideways row: bring the open one into view */
{const n=document.querySelector('nav.tabs'),t=n&&n.querySelector('[aria-current=page]');
const fit=()=>{if(!t||n.scrollWidth<=n.clientWidth)return;const nr=n.getBoundingClientRect(),tr=t.getBoundingClientRect();
let d=0;if(tr.right>nr.right)d=tr.right-nr.right+12;else if(tr.left<nr.left)d=-(nr.left-tr.left+12);
if(d)n.scrollTo({left:n.scrollLeft+d,behavior:'instant'});};
fit();if(document.fonts)document.fonts.ready.then(fit);addEventListener('load',fit);}
