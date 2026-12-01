// Cole no `evaluate_script` do navegador (app aberto em viewport de celular) para medir os destaques.
// Troque a lista pelos RÓTULOS (aria-label ou texto) dos botões que o artigo cita. Devolve cada caixa em
// px CSS da viewport — o formato de `--destaque=x,y,w,h` — e a caixa que une todas ("uniao").
() => {
  const rotulos = ['Subir meio tom', 'Descer meio tom']; // ← edite
  const caixa = (el) => { const r = el.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; };
  const achar = (r) => [...document.querySelectorAll('button, a, [role=button], input, h1, h2')]
    .find((e) => ((e.getAttribute('aria-label') || e.textContent || '').trim().startsWith(r)) && e.getBoundingClientRect().width > 0);
  const itens = rotulos.map((r) => { const el = achar(r); if (el) el.scrollIntoView({ block: 'nearest' }); return { rotulo: r, caixa: el ? caixa(el) : null }; });
  const ok = itens.filter((i) => i.caixa).map((i) => i.caixa);
  const x0 = Math.min(...ok.map((c) => c[0])), y0 = Math.min(...ok.map((c) => c[1]));
  const x1 = Math.max(...ok.map((c) => c[0] + c[2])), y1 = Math.max(...ok.map((c) => c[1] + c[3]));
  return { viewport: [innerWidth, innerHeight], itens, uniao: ok.length ? [x0, y0, x1 - x0, y1 - y0] : null };
}
