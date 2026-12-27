/* Listas de seleção que abrem sempre para baixo, com rolagem interna.
   O <select> original continua guardando o valor, então validação, currículo e envio não mudam. */
(() => {
  let aberta = null, seq = 0; const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const caixa = document.createElement('ul'); caixa.className = 'lista-op'; caixa.id = 'lista-op'; caixa.setAttribute('role', 'listbox'); caixa.hidden = true;
  const pos = () => { if (!aberta) return; const r = aberta.bt.getBoundingClientRect(); caixa.style.left = r.left + scrollX + 'px'; caixa.style.top = r.bottom + scrollY + 6 + 'px'; caixa.style.width = r.width + 'px'; };
  const fecha = foco => { if (!aberta) return; const a = aberta; aberta = null; caixa.hidden = true; a.bt.setAttribute('aria-expanded', 'false'); a.bt.removeAttribute('aria-activedescendant'); if (foco) a.bt.focus({ preventScroll: true }); };
  const marca = i => { const o = caixa.children; if (!o.length) return; i = Math.max(0, Math.min(o.length - 1, i)); aberta.i = i; [...o].forEach((x, k) => x.classList.toggle('foco', k === i)); aberta.bt.setAttribute('aria-activedescendant', o[i].id); const y = o[i].offsetTop, h = o[i].offsetHeight; if (y < caixa.scrollTop) caixa.scrollTop = y; else if (y + h > caixa.scrollTop + caixa.clientHeight) caixa.scrollTop = y + h - caixa.clientHeight; };
  const escolhe = i => { const s = aberta.sel, mudou = s.selectedIndex !== i; s.selectedIndex = i; const m = aberta.mostra; fecha(true); m(); if (mudou) { s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); } };
  const abre = a => {
    fecha(); aberta = a; caixa.textContent = '';
    [...a.sel.options].forEach((o, i) => { const li = document.createElement('li'); li.id = 'lista-op-' + i; li.setAttribute('role', 'option'); li.textContent = o.textContent; li.setAttribute('aria-selected', i === a.sel.selectedIndex); caixa.append(li); });
    caixa.hidden = false; a.bt.setAttribute('aria-expanded', 'true'); pos(); const i = Math.max(0, a.sel.selectedIndex); marca(i); caixa.scrollTop = Math.max(0, caixa.children[i] ? caixa.children[i].offsetTop - 44 : 0);
    /* sem espaço embaixo: a página rola, em vez de a lista abrir para cima */
    const falta = caixa.getBoundingClientRect().bottom + 14 - innerHeight; if (falta > 0) scrollBy({ top: falta, behavior: calmo ? 'instant' : 'smooth' });
  };
  const monta = sel => {
    if (sel.dataset.lista) return; sel.dataset.lista = ++seq;
    const cx = document.createElement('div'), bt = document.createElement('button'); cx.className = 'lista'; bt.type = 'button'; bt.className = 'lista-bt'; bt.setAttribute('role', 'combobox'); bt.setAttribute('aria-haspopup', 'listbox'); bt.setAttribute('aria-expanded', 'false'); bt.setAttribute('aria-controls', 'lista-op');
    const rot = (sel.id && document.querySelector(`label[for="${sel.id}"]`)) || sel.closest('.field')?.querySelector('label');
    sel.before(cx); cx.append(sel, bt); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    const a = { sel, bt, i: 0, mostra() { const o = sel.options[sel.selectedIndex], t = o ? o.textContent : ''; bt.textContent = t; bt.disabled = sel.disabled; bt.classList.toggle('erro', sel.classList.contains('campo-erro')); bt.classList.toggle('vazio', !sel.value); bt.setAttribute('aria-label', (rot ? rot.textContent.trim().replace(/[:*]\s*$/, '') + ': ' : '') + t); } };
    a.mostra(); sel.addEventListener('change', a.mostra); sel.addEventListener('invalid', () => bt.classList.add('erro')); sel.form?.addEventListener('reset', () => setTimeout(a.mostra)); sel.addEventListener('focus', () => bt.focus()); if (rot) rot.addEventListener('click', e => { e.preventDefault(); bt.focus(); });
    new MutationObserver(a.mostra).observe(sel, { childList: true, attributes: true, attributeFilter: ['disabled', 'class', 'style'] });
    bt.addEventListener('click', () => aberta === a ? fecha() : abre(a));
    let busca = '', tb; bt.addEventListener('keydown', e => {
      const k = e.key; if (aberta !== a) { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(k)) { e.preventDefault(); e.stopPropagation(); abre(a); } else if (k.length !== 1) return; else abre(a); if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(k)) return; }
      if (k === 'Escape') { e.preventDefault(); fecha(true); } else if (k === 'Tab') fecha(); else if (k === 'Enter' || k === ' ') { e.preventDefault(); e.stopPropagation(); escolhe(a.i); }
      else if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); marca(a.i + (k === 'ArrowDown' ? 1 : -1)); } else if (k === 'PageDown' || k === 'PageUp') { e.preventDefault(); marca(a.i + (k === 'PageDown' ? 5 : -5)); } else if (k === 'Home' || k === 'End') { e.preventDefault(); marca(k === 'Home' ? 0 : 1e4); }
      else if (k.length === 1) { clearTimeout(tb); tb = setTimeout(() => busca = '', 700); busca += k.toLowerCase(); const n = [...sel.options].findIndex(o => o.textContent.toLowerCase().startsWith(busca)); if (n >= 0) marca(n); }
    });
  };
  const todos = r => r.querySelectorAll('select').forEach(monta);
  const inicia = () => { document.body.append(caixa); todos(document); new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1 && !n.closest('.lista')) n.matches('select') ? monta(n) : todos(n); }))).observe(document.querySelector('main'), { childList: true, subtree: true }); };
  caixa.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') e.preventDefault(); }); caixa.addEventListener('click', e => { const li = e.target.closest('li'); if (li) escolhe([...caixa.children].indexOf(li)); });
  document.addEventListener('pointerdown', e => { if (aberta && !caixa.contains(e.target) && !aberta.bt.contains(e.target)) fecha(); }); addEventListener('resize', pos);
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', () => setTimeout(inicia)) : inicia();
})();
