/* email.js — email ke kandidat: undang interview / terima / tolak halus. */
(function () {
  var jenis = "Undang Interview";
  function mount(view, ctx) {
    view.appendChild(UI.el("div", { class: "view-head" }, [
      UI.el("div", {}, [UI.el("div", { class: "kick", text: "Email" }), UI.el("h1", { class: "h1", text: "Email Kandidat" }), UI.el("div", { class: "sub", text: "Undangan, penerimaan, atau penolakan yang sopan." })])
    ]));
    var bar = UI.el("div", { class: "panel mb16" });
    var jRow = UI.el("div", { class: "row gap8", style: "margin-bottom:12px" });
    ["Undang Interview", "Terima", "Tolak Halus"].forEach(function (n) { var b = UI.el("button", { class: "btn btn-sm " + (n === jenis ? "btn-primary" : "btn-ghost"), text: n }); b.onclick = function () { jenis = n; Array.prototype.forEach.call(jRow.children, function (c) { c.className = "btn btn-sm btn-ghost"; }); b.className = "btn btn-sm btn-primary"; }; jRow.appendChild(b); });
    var nama = UI.el("input", { class: "input", placeholder: "Nama kandidat" });
    var posisi = UI.el("input", { class: "input", placeholder: "Posisi" });
    bar.appendChild(UI.el("label", { class: "fld" }, [UI.el("span", { text: "Jenis email" }), jRow]));
    bar.appendChild(UI.el("div", { class: "grid2" }, [
      UI.el("label", { class: "fld", style: "margin:0" }, [UI.el("span", { text: "Kandidat" }), nama]),
      UI.el("label", { class: "fld", style: "margin:0" }, [UI.el("span", { text: "Posisi" }), posisi])
    ]));
    bar.appendChild(UI.el("button", { class: "btn btn-primary mt16", text: "✦ Buat email", onclick: run }));
    view.appendChild(bar);
    var out = UI.el("div"); view.appendChild(out);
    out.appendChild(UI.el("div", { class: "empty", text: "Email muncul di sini." }));

    function run() {
      if (!ctx.ai.hasKey()) { UI.toast("Isi API key dulu", "err"); ctx.shell.openSettings(); return; }
      UI.clear(out); out.appendChild(UI.spinner("Menulis email…"));
      var prompt = ctx.brain.context() + "\n\nBuat email " + jenis + " untuk kandidat " + (nama.value || "kandidat") + " posisi " + (posisi.value || "-") + ". Profesional, hangat. Balas JSON: {\"subjek\":\"..\",\"isi\":\"badan email\"}. Bahasa Indonesia.";
      ctx.ai.ask({ prompt: prompt, json: true, temp: 0.7 }).then(function (r) {
        if (typeof r === "string") { UI.clear(out); out.appendChild(UI.el("div", { class: "ai-out", text: r })); return; }
        UI.clear(out);
        var full = "Subjek: " + (r.subjek || "") + "\n\n" + (r.isi || "");
        out.appendChild(UI.el("div", { class: "panel" }, [
          UI.el("div", { class: "kick mb16", text: "Subjek" }), UI.el("div", { style: "font-weight:600;font-size:15px;margin-bottom:14px", text: r.subjek || "" }),
          UI.el("div", { class: "kick mb16", text: "Isi" }), UI.el("div", { class: "ai-out", text: r.isi || "" }),
          UI.el("button", { class: "btn btn-ghost btn-sm mt16", text: "Salin", onclick: function () { navigator.clipboard && navigator.clipboard.writeText(full); UI.toast("Disalin", "ok"); } })
        ]));
        ctx.brain.logResult({ modul: "email", jenis: jenis });
      }).catch(function (e) { UI.clear(out); out.appendChild(UI.el("p", { class: "down", text: e.message })); });
    }
  }
  Shell.register({ id: "email", nama: "Email", ikon: "✉", sep: true, mount: mount });
})();
