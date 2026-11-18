/*
 * fluxo.js — diagrama de caminho navegável passo a passo.
 *
 * Uso:
 * <div class="fluxo" data-fluxo='{
 *   "nos": [
 *     {"id":"nav","nome":"Navegador","sub":"seu PC"},
 *     {"id":"dns","nome":"Resolvedor DNS"},
 *     {"id":"srv","nome":"Servidor","sub":"nginx + PHP"}
 *   ],
 *   "passos": [
 *     {"de":"nav","para":"dns","titulo":"Pergunta o IP","texto":"O navegador pergunta…","dado":"exemplo.com?"},
 *     {"de":"dns","para":"nav","titulo":"Responde","texto":"…","dado":"93.184.216.34"},
 *     {"em":"srv","titulo":"Processa","texto":"Passo que acontece dentro de um nó só"}
 *   ]
 * }'></div>
 * <script src="../assets/fluxo.js"></script>
 *
 * Na impressão, mostra todos os passos como lista numerada.
 */
(function () {
  const css = `
  .fluxo { border:1px solid var(--line); border-radius:8px; padding:1rem; margin:1.8rem 0; background:var(--bg); font-family:var(--sans); }
  .fluxo-nos { display:flex; flex-wrap:wrap; gap:.5rem; justify-content:space-between; position:relative; }
  .fluxo-no { flex:1 1 7rem; min-width:6.5rem; text-align:center; padding:.6rem .4rem; border:1.5px solid var(--line); border-radius:6px; background:var(--card); transition:all .25s; }
  .fluxo-no b { display:block; font-size:.85rem; }
  .fluxo-no small { color:var(--muted); font-size:.7rem; }
  .fluxo-no.origem { border-color:var(--accent-2); box-shadow:0 0 0 3px color-mix(in srgb, var(--accent-2) 20%, transparent); }
  .fluxo-no.destino { border-color:var(--accent); box-shadow:0 0 0 3px color-mix(in srgb, var(--accent) 20%, transparent); }
  .fluxo-trilho { position:relative; height:2.2rem; margin:.4rem 0; }
  .fluxo-trilho .linha { position:absolute; top:50%; height:2px; background:var(--accent-2); transition:all .35s; }
  .fluxo-trilho .pacote { position:absolute; top:50%; transform:translate(-50%,-50%); background:var(--accent-2); color:var(--bg); font-family:var(--mono); font-size:.68rem; padding:.15rem .45rem; border-radius:10px; white-space:nowrap; transition:left .6s ease; max-width:14rem; overflow:hidden; text-overflow:ellipsis; }
  .fluxo-texto { min-height:4.5rem; }
  .fluxo-texto .n { color:var(--muted); font-size:.75rem; }
  .fluxo-texto h4 { margin:.1rem 0 .3rem; font-size:1rem; }
  .fluxo-texto p { margin:0; font-family:var(--serif); font-size:.95rem; }
  .fluxo-controles { display:flex; gap:.5rem; align-items:center; margin-top:.8rem; }
  .fluxo-controles .pontos { flex:1; display:flex; gap:4px; justify-content:center; flex-wrap:wrap; }
  .fluxo-controles .pontos span { width:8px; height:8px; border-radius:50%; background:var(--line); cursor:pointer; }
  .fluxo-controles .pontos span.on { background:var(--accent-2); }
  .fluxo-impressao { display:none; }
  @media print { .fluxo-trilho, .fluxo-texto { display:none; } .fluxo-impressao { display:block; font-size:.85rem; } }
  `;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  document.querySelectorAll(".fluxo[data-fluxo]").forEach(el => {
    let cfg;
    try { cfg = JSON.parse(el.dataset.fluxo); } catch (e) { el.textContent = "Erro no JSON do fluxo: " + e.message; return; }
    const nos = cfg.nos, passos = cfg.passos;
    const idx = Object.fromEntries(nos.map((n, i) => [n.id, i]));
    el.innerHTML = `
      <div class="fluxo-nos">${nos.map(n => `<div class="fluxo-no" data-id="${esc(n.id)}"><b>${esc(n.nome)}</b>${n.sub ? `<small>${esc(n.sub)}</small>` : ""}</div>`).join("")}</div>
      <div class="fluxo-trilho"><div class="linha"></div><div class="pacote"></div></div>
      <div class="fluxo-texto"></div>
      <div class="fluxo-controles">
        <button class="botao ant">← anterior</button>
        <div class="pontos">${passos.map((_, i) => `<span data-i="${i}"></span>`).join("")}</div>
        <button class="botao prox">próximo →</button>
      </div>
      <ol class="fluxo-impressao">${passos.map(p => `<li><b>${esc(p.titulo)}</b>: ${esc(p.texto)}</li>`).join("")}</ol>`;
    const noEls = [...el.querySelectorAll(".fluxo-no")];
    const linha = el.querySelector(".linha"), pacote = el.querySelector(".pacote");
    const texto = el.querySelector(".fluxo-texto"), pontos = [...el.querySelectorAll(".pontos span")];
    const ant = el.querySelector(".ant"), prox = el.querySelector(".prox");
    const trilho = el.querySelector(".fluxo-trilho");
    let atual = 0;

    function centro(i) {
      const r = noEls[i].getBoundingClientRect(), t = trilho.getBoundingClientRect();
      return r.left + r.width / 2 - t.left;
    }
    function mostrar(i) {
      atual = Math.max(0, Math.min(passos.length - 1, i));
      const p = passos[atual];
      noEls.forEach(n => n.classList.remove("origem", "destino"));
      const a = p.em != null ? idx[p.em] : idx[p.de], b = p.em != null ? idx[p.em] : idx[p.para];
      if (a == null || b == null) { texto.textContent = "Passo com id de nó inválido."; return; }
      noEls[a].classList.add("origem"); if (b !== a) noEls[b].classList.add("destino");
      const xa = centro(a), xb = centro(b);
      linha.style.left = Math.min(xa, xb) + "px"; linha.style.width = Math.abs(xb - xa) + "px";
      linha.style.opacity = a === b ? 0 : 1;
      pacote.textContent = p.dado || (a === b ? "⚙ processando" : "→");
      pacote.style.left = xa + "px";
      requestAnimationFrame(() => requestAnimationFrame(() => { pacote.style.left = xb + "px"; }));
      texto.innerHTML = `<span class="n">Passo ${atual + 1} de ${passos.length}</span><h4>${esc(p.titulo)}</h4><p>${p.html || esc(p.texto)}</p>`;
      pontos.forEach((s, j) => s.classList.toggle("on", j <= atual));
      ant.disabled = atual === 0; prox.disabled = atual === passos.length - 1;
    }
    ant.onclick = () => mostrar(atual - 1);
    prox.onclick = () => mostrar(atual + 1);
    pontos.forEach(s => s.onclick = () => mostrar(+s.dataset.i));
    el.tabIndex = 0;
    el.addEventListener("keydown", e => { if (e.key === "ArrowRight") mostrar(atual + 1); if (e.key === "ArrowLeft") mostrar(atual - 1); });
    window.addEventListener("resize", () => mostrar(atual));
    mostrar(0);
  });
})();
