(async function(){
  let ronToEur = 0.20; // fallback
  try {
    const r = await fetch('https://api.exchangerate.host/latest?base=RON&symbols=EUR');
    const j = await r.json();
    if (j && j.rates && j.rates.EUR) ronToEur = j.rates.EUR;
  } catch(e){}
  document.querySelectorAll('[data-price-ron]').forEach(el=>{
    const ron = parseFloat(el.getAttribute('data-price-ron'));
    const eurEl = el.querySelector('[data-price-eur]');
    if (eurEl && !isNaN(ron)) eurEl.textContent = `(≈ ${(ron*ronToEur).toFixed(2)} EUR)`;
  });
})();