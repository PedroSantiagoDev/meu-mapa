// Quiz com feedback adiado e calibração de certeza.
// Uso: <div class="quiz" data-quiz="ID"></div> + <script type="application/json" id="ID">[...]</script>
// Cada questão: { stem (HTML), options: [..], answer: índice, why (HTML) }
(function () {
  const CONF = [["chute", "chutei"], ["acho", "acho que sei"], ["sei", "tenho certeza"]];

  function el(tag, attrs = {}, html = "") {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (html) e.innerHTML = html;
    return e;
  }

  function build(root) {
    const id = root.dataset.quiz;
    const questions = JSON.parse(document.getElementById(id).textContent);
    const blocks = [];

    questions.forEach((q, i) => {
      const box = el("div", { class: "quiz-q" });
      box.appendChild(el("p", { class: "stem" }, `<span class="num">${i + 1}.</span>${q.stem}`));
      q.options.forEach((opt, j) => {
        const lab = el("label");
        const inp = el("input", { type: "radio", name: `${id}-q${i}`, value: j });
        lab.appendChild(inp);
        lab.appendChild(document.createTextNode(" "));
        const span = el("span"); span.textContent = opt; lab.appendChild(span);
        box.appendChild(lab);
      });
      const conf = el("div", { class: "conf" }, "Certeza: ");
      CONF.forEach(([v, text]) => {
        const lab = el("label");
        lab.appendChild(el("input", { type: "radio", name: `${id}-c${i}`, value: v }));
        lab.appendChild(document.createTextNode(" " + text));
        conf.appendChild(lab);
      });
      box.appendChild(conf);
      box.appendChild(el("div", { class: "why" }, q.why));
      root.appendChild(box);
      blocks.push(box);
    });

    const actions = el("div", { class: "quiz-actions" });
    const btn = el("button", { class: "quiz", disabled: "" }, "Corrigir");
    const hint = el("span", { class: "muted small" }, "  Responda todas as questões e marque a certeza de cada uma.");
    actions.appendChild(btn); actions.appendChild(hint);
    root.appendChild(actions);
    const result = el("div", { class: "quiz-result" });
    root.appendChild(result);

    const picked = (i, kind) => {
      const c = root.querySelector(`input[name="${id}-${kind}${i}"]:checked`);
      return c ? c.value : null;
    };

    root.addEventListener("change", () => {
      const done = questions.every((_, i) => picked(i, "q") !== null && picked(i, "c") !== null);
      btn.disabled = !done;
    });

    btn.addEventListener("click", () => {
      const stats = { chute: [0, 0], acho: [0, 0], sei: [0, 0] };
      let score = 0;
      questions.forEach((q, i) => {
        const a = Number(picked(i, "q"));
        const c = picked(i, "c");
        const ok = a === q.answer;
        if (ok) score++;
        stats[c][ok ? 0 : 1]++;
        const labels = blocks[i].querySelectorAll(":scope > label");
        labels.forEach((lab, j) => {
          if (j === q.answer) lab.classList.add("right");
          else if (j === a) lab.classList.add("wrong");
        });
        blocks[i].classList.add("graded");
        blocks[i].querySelectorAll("input").forEach((inp) => (inp.disabled = true));
      });
      btn.disabled = true; hint.textContent = "";
      const rows = CONF.map(([v, text]) =>
        `<tr><td>${text}</td><td>${stats[v][0]}</td><td>${stats[v][1]}</td></tr>`).join("");
      result.innerHTML =
        `<p><strong>${score} de ${questions.length}</strong>. Leia a explicação de cada erro.</p>
         <table><tr><th>Certeza</th><th>Acertos</th><th>Erros</th></tr>${rows}</table>
         <p class="small muted">Erro com "tenho certeza" é o mais valioso: é um modelo mental errado, não falta de informação.
         Mande o resultado (placar + tabela) para o mentor.</p>`;
    });
  }

  document.querySelectorAll(".quiz[data-quiz]").forEach(build);
})();
