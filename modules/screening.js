/* screening.js — pertanyaan screening kandidat + tujuannya. */
(function () {
  function mount(view, ctx) {
    view.appendChild(UI.el("div", { class: "view-head" }, [
      UI.el("div", {}, [UI.el("div", { class: "kick", text: "Screening" }), UI.el("h1", { class: "h1", text: "Pertanyaan Screening" }), UI.el("div", { class: "sub", text: "Pertanyaan tajam + apa yang dinilai." })])
    ]));
    var bar = UI.el("div", { class: "panel mb16" });
    var posisi = UI.el("input", { class: "input", placeholder: "Posisi yang diseleksi" });
    bar.appendChild(UI.el("div", { class: "row gap12", style: "align-items:flex-end" }, [
      UI.el("label", { class: "fld", style: "flex:1;margin:0" }, [UI.el("span", { text: "Posisi" }), posisi]),
      UI.el("button", { class: "btn btn-primary", text: "✦ Buat pertanyaan", onclick: run })
    ]));
    view.appendChild(bar);
    var out = UI.el("div"); view.appendChild(out);
    out.appendChild(UI.el("div", { class: "empty", text: "Daftar pertanyaan muncul di sini." }));

    function run() {
      if (!posisi.value.trim()) { UI.toast("Isi posisi", "err"); return; }
      if (!ctx.ai.hasKey()) { UI.toast("Isi API key dulu", "err"); ctx.shell.openSettings(); return; }
      UI.clear(out); out.appendChild(UI.spinner("Menyusun pertanyaan…"));
      var prompt = ctx.brain.context() + "\n\nPosisi: " + posisi.value.trim() + "\n\n" +
        "Balas JSON: {\"pertanyaan\":[{\"q\":\"pertanyaan wawancara\",\"nilai\":\"apa yang dinilai dari jawaban\"}]}. Beri 7 pertanyaan (campuran teknis, sikap, situasional). Bahasa Indonesia.";
      ctx.ai.ask({ prompt: prompt, json: true, temp: 0.7 }).then(function (r) {
        if (typeof r === "string") { UI.clear(out); out.appendChild(UI.el("div", { class: "ai-out", text: r })); return; }
        UI.clear(out);
        var box = UI.el("div", { class: "panel" });
        (r.pertanyaan || []).forEach(function (q, i) {
          box.appendChild(UI.el("div", { style: "padding:13px 0;border-bottom:1px solid var(--line)" }, [
            UI.el("div", { style: "font-weight:600;font-size:15px", text: (i + 1) + ". " + (q.q || "") }),
            UI.el("div", { class: "sub", style: "margin-top:5px" }, [UI.el("span", { class: "pill pill-accent", text: "Menilai" }), document.createTextNode(" " + (q.nilai || ""))])
          ]));
        });
        out.appendChild(box);
        ctx.brain.logResult({ modul: "screening", posisi: posisi.value.trim() });
      }).catch(function (e) { UI.clear(out); out.appendChild(UI.el("p", { class: "down", text: e.message })); });
    }
  }
  Shell.register({ id: "screening", nama: "Screening", ikon: "◎", mount: mount });
})();
