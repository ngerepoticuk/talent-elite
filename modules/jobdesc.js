/* jobdesc.js — job description + iklan lowongan + kualifikasi. */
(function () {
  function mount(view, ctx) {
    view.appendChild(UI.el("div", { class: "view-head" }, [
      UI.el("div", {}, [UI.el("div", { class: "kick", text: "Job Desc" }), UI.el("h1", { class: "h1", text: "Job Description" }), UI.el("div", { class: "sub", text: "Deskripsi posisi + iklan lowongan menarik." })])
    ]));
    var bar = UI.el("div", { class: "panel mb16" });
    var posisi = UI.el("input", { class: "input", placeholder: "Posisi, mis. Admin Sosial Media" });
    var level = UI.el("input", { class: "input", placeholder: "Level / tipe, mis. fulltime junior" });
    bar.appendChild(UI.el("div", { class: "grid2" }, [
      UI.el("label", { class: "fld", style: "margin:0" }, [UI.el("span", { text: "Posisi" }), posisi]),
      UI.el("label", { class: "fld", style: "margin:0" }, [UI.el("span", { text: "Level" }), level])
    ]));
    bar.appendChild(UI.el("button", { class: "btn btn-primary mt16", text: "✦ Buat job desc", onclick: run }));
    view.appendChild(bar);
    var out = UI.el("div"); view.appendChild(out);
    out.appendChild(UI.el("div", { class: "empty", text: "Job description muncul di sini." }));

    function copyBtn(t) { return UI.el("button", { class: "btn btn-ghost btn-sm mt16", text: "Salin", onclick: function () { navigator.clipboard && navigator.clipboard.writeText(t); UI.toast("Disalin", "ok"); } }); }
    function sec(t, node) { return UI.el("div", { class: "panel mb16" }, [UI.el("div", { class: "kick mb16", text: t }), node]); }
    function run() {
      if (!posisi.value.trim()) { UI.toast("Isi posisi", "err"); return; }
      if (!ctx.ai.hasKey()) { UI.toast("Isi API key dulu", "err"); ctx.shell.openSettings(); return; }
      UI.clear(out); out.appendChild(UI.spinner("Menyusun job desc…"));
      var prompt = ctx.brain.context() + "\n\nPosisi: " + posisi.value.trim() + " (" + (level.value || "-") + ")\n\n" +
        "Balas JSON: {\"jobdesc\":\"deskripsi pekerjaan terstruktur (ringkasan, tanggung jawab, persyaratan)\",\"iklan\":\"iklan lowongan singkat menarik untuk sosmed\",\"kualifikasi\":[\"5 kualifikasi kunci\"]}. Bahasa Indonesia.";
      ctx.ai.ask({ prompt: prompt, json: true, temp: 0.7 }).then(function (r) {
        if (typeof r === "string") { UI.clear(out); out.appendChild(UI.el("div", { class: "ai-out", text: r })); return; }
        UI.clear(out);
        out.appendChild(sec("Job description", UI.el("div", {}, [UI.el("div", { class: "ai-out", text: r.jobdesc || "" }), copyBtn(r.jobdesc || "")])));
        if (r.kualifikasi) { var k = UI.el("div", { class: "row gap8" }); r.kualifikasi.forEach(function (x) { k.appendChild(UI.el("span", { class: "pill pill-accent", text: x })); }); out.appendChild(sec("Kualifikasi", k)); }
        out.appendChild(sec("Iklan lowongan", UI.el("div", {}, [UI.el("div", { class: "ai-out", text: r.iklan || "" }), copyBtn(r.iklan || "")])));
        ctx.brain.logResult({ modul: "jobdesc", posisi: posisi.value.trim() });
      }).catch(function (e) { UI.clear(out); out.appendChild(UI.el("p", { class: "down", text: e.message })); });
    }
  }
  Shell.register({ id: "jobdesc", nama: "Job Desc", ikon: "▤", mount: mount });
})();
