document.querySelectorAll('[data-stock-qty]').forEach(el=>{
  const q = parseInt(el.getAttribute('data-stock-qty'),10) || 0;
  if (q <= 0) el.innerText = 'Stoc epuizat';
  else if (q < 50) el.innerText = `Stoc limitat: ${q}`;
  else el.innerText = `În stoc: ${q}`;
});