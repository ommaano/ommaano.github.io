/* on phones the tabs are a sideways row: bring the open one into view */
{const n=document.querySelector('nav.tabs'),t=n&&n.querySelector('[aria-current=page]');
if(t&&n.scrollWidth>n.clientWidth){const over=t.offsetLeft+t.offsetWidth-(n.scrollLeft+n.clientWidth);if(over>0||t.offsetLeft<n.scrollLeft)n.scrollLeft=Math.max(0,t.offsetLeft+t.offsetWidth-n.clientWidth+12);}}
