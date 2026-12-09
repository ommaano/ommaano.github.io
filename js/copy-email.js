/* Copy email: copies the address; if the browser blocks it, selects the address instead */
{const b=document.getElementById('copyEmail'),st=document.getElementById('copyStatus');let timer;
if(b&&window.__ct){b.closest('.copy-row').hidden=false;}
if(b&&window.__ct)b.addEventListener('click',async()=>{clearTimeout(timer);st.textContent='';
  try{await navigator.clipboard.writeText(window.__ct.e);b.textContent='Copied';timer=setTimeout(()=>{b.textContent='Copy email';},2000);}
  catch(e){const s=document.querySelector('[data-ct=e]'),r=document.createRange();r.selectNodeContents(s);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);st.textContent='Press Ctrl+C to copy';timer=setTimeout(()=>{st.textContent='';},4000);}});}
