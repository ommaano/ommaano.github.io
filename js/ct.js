/* contact details are stored scrambled so they never sit in the files as plain text */
{const d=a=>String.fromCharCode(...a.map(n=>n^23));
window.__ct={e:d([120,122,122,118,118,121,120,57,99,114,116,127,87,112,122,118,126,123,57,116,120,122]),t:d([60,37,32,32,37,37,33,47,38,35,34,34]),d:d([39,32,37,55,37,33,47,55,38,35,34,34])};
document.querySelectorAll('[data-ct]').forEach(el=>{const k=el.dataset.ct;if(k==='e')el.textContent=__ct.e;if(k==='m')el.href='mailto:'+__ct.e;const box=el.closest('[hidden]');if(box)box.hidden=false;});}
