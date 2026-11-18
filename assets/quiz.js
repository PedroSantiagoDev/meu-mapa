/*
 * quiz.js — quiz de recuperação com feedback imediato.
 *
 * Uso:
 * <div class="quiz" data-quiz='[
 *   {"p":"Pergunta?","op":["alternativa um","alternativa dois","alternativa três"],"certa":1,
 *    "porque":"Explicação mostrada depois de responder."}
 * ]'></div>
 * <script src="../assets/quiz.js"></script>
 *
 * Regras de autoria (da skill /teach): alternativas com o mesmo número de palavras
 * e tamanho parecido; varie a posição da certa entre perguntas.
 */
(function () {
  const css = `
  .quiz { margin:1.8rem 0; font-family:var(--sans); }
  .quiz-q { border:1px solid var(--line); border-radius:8px; padding:1rem; margin-bottom:1rem; background:var(--bg); }
  .quiz-q .enunciado { font-family:var(--serif); font-size:1rem; margin:0 0 .7rem; }
  .quiz-q .enunciado .n { font-family:var(--sans); color:var(--muted); font-size:.75rem; display:block; }
  .quiz-q button.op { display:block; width:100%; text-align:left; margin:.35rem 0; padding:.55rem .8rem; font:inherit; font-size:.88rem; color:var(--fg); background:var(--card); border:1.5px solid var(--line); border-radius:6px; cursor:pointer; }
  .quiz-q button.op:hover:not(:disabled) { border-color:var(--accent-2); }
  .quiz-q button.op.certa { border-color:var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--card)); }
  .quiz-q button.op.errada { border-color:var(--erro); background:color-mix(in srgb, var(--erro) 12%, var(--card)); }
  .quiz-q button.op:disabled { cursor:default; }
  .quiz-q .porque { display:none; margin-top:.6rem; font-family:var(--serif); font-size:.92rem; border-left:3px solid var(--line); padding-left:.7rem; }
  .quiz-q.respondida .porque { display:block; }
  .quiz-placar { font-size:.85rem; color:var(--muted); }
  `;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  document.querySelectorAll(".quiz[data-quiz]").forEach(el => {
    let qs;
    try { qs = JSON.parse(el.dataset.quiz); } catch (e) { el.textContent = "Erro no JSON do quiz: " + e.message; return; }
    let acertos = 0, respondidas = 0;
    el.innerHTML = qs.map((q, i) => `
      <div class="quiz-q" data-i="${i}">
        <p class="enunciado"><span class="n">Pergunta ${i + 1} de ${qs.length}</span>${esc(q.p)}</p>
        ${q.op.map((o, j) => `<button class="op" data-j="${j}">${esc(o)}</button>`).join("")}
        <div class="porque">${q.porque || ""}</div>
      </div>`).join("") + `<p class="quiz-placar">Responda sem consultar. Errar aqui é parte do método.</p>`;
    const placar = el.querySelector(".quiz-placar");
    el.querySelectorAll(".quiz-q").forEach(box => {
      const q = qs[+box.dataset.i];
      box.querySelectorAll("button.op").forEach(b => b.onclick = () => {
        const j = +b.dataset.j;
        box.querySelectorAll("button.op").forEach(x => { x.disabled = true; if (+x.dataset.j === q.certa) x.classList.add("certa"); });
        if (j !== q.certa) b.classList.add("errada"); else acertos++;
        respondidas++; box.classList.add("respondida");
        placar.textContent = `${acertos} de ${respondidas} certas` + (respondidas === qs.length ? ". Leve os erros para o mentor." : "");
      });
    });
  });
})();
