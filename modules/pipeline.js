/* pipeline.js — Pipeline kandidat. Tahap rekrutmen, skor kandidat,
   insight siapa yang harus diprioritaskan. */
(function () {
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  var STAGES = [["lamar", "Pelamar"], ["screening", "Screening"], ["interview", "Interview"], ["offer", "Offer"], ["tolak", "Tidak Lolos"]];

  function mount(view, ctx) {
    if (window.Remind) { var __rp = Remind.panel(ctx); __rp.classList.add("mb16"); view.appendChild(__rp); }
    view.appendChild(UI.hero({
      kick: "Pipeline", title: "Pipeline Kandidat",
      sub: "Lacak kandidat per tahap + skor, jangan ada talenta terlewat.",
      actions: [UI.el("button", { class: "btn btn-primary btn-sm", onclick: function () { edit(null); } }, [UI.icon("plus"), "Kandidat baru"])]
    }));
    var sumWrap = UI.el("div"); view.appendChild(sumWrap);
    var insWrap = UI.el("div"); view.appendChild(insWrap);
    var board = UI.el("div", { class: "mt16" }); view.appendChild(board);
    function data() { return Store.get("rek_pipeline", []); }
    function scoreColor(s) { return s >= 75 ? "var(--ok)" : s >= 50 ? "var(--brass)" : "var(--warn)"; }

    function render() {
      var d = data();
      var aktif = d.filter(function (x) { return x.status !== "tolak"; });
      UI.clear(sumWrap);
      sumWrap.appendChild(UI.el("div", { class: "cards" }, [
        UI.el("div", { class: "card" }, [UI.el("div", { class: "clbl", text: "Kandidat Aktif" }), UI.el("div", { class: "cval", text: aktif.length + "" })]),
        UI.el("div", { class: "card" }, [UI.el("div", { class: "clbl", text: "Tahap Interview" }), UI.el("div", { class: "cval", text: d.filter(function (x) { return x.status === "interview"; }).length + "" })]),
        UI.el("div", { class: "card" }, [UI.el("div", { class: "clbl", text: "Skor Tertinggi" }), UI.el("div", { class: "cval", text: (aktif.length ? Math.max.apply(null, aktif.map(function (x) { return +x.skor || 0; })) : 0) + "" })])
      ]));
      UI.clear(insWrap);
      if (!d.length) { UI.clear(board); insWrap.appendChild(UI.el("div", { class: "panel mt16" }, [UI.el("div", { class: "empty", html: "Pipeline kosong.<br>Tambah kandidat — beri skor, geser antar-tahap, app menyorot kandidat terbaik yang harus diprioritaskan." })])); return; }
      var topInterview = aktif.filter(function (x) { return x.status === "interview"; }).sort(function (a, b) { return (+b.skor) - (+a.skor); })[0];
      if (topInterview) insWrap.appendChild(UI.el("div", { class: "briefing mt16" }, [UI.el("div", { class: "bh", text: "◆ Prioritaskan" }), UI.el("p", { html: "<b>" + topInterview.nama + "</b> (skor " + (topInterview.skor || "-") + ", " + (topInterview.posisi || "") + ") kandidat terkuat di tahap interview. Jadwalkan keputusan." })]));
      UI.clear(board);
      var grid = UI.el("div", { class: "grid3" });
      STAGES.forEach(function (st) {
        var list = d.filter(function (x) { return x.status === st[0]; }).sort(function (a, b) { return (+b.skor) - (+a.skor); });
        var col = UI.el("div", { class: "panel" }, [UI.el("div", { class: "flex between center mb16" }, [UI.el("div", { class: "kick", text: st[1] }), UI.el("span", { class: "pill pill-brass", text: list.length + "" })])]);
        if (!list.length) col.appendChild(UI.el("div", { class: "empty", style: "padding:12px 0;font-size:12px", text: "—" }));
        list.forEach(function (x) {
          col.appendChild(UI.el("div", { style: "padding:8px 0;border-bottom:1px solid var(--line)" }, [
            UI.el("div", { class: "flex between center" }, [UI.el("b", { style: "font-size:13px", text: x.nama }), UI.el("span", { class: "pill", style: "background:color-mix(in srgb," + scoreColor(+x.skor || 0) + " 16%,transparent);color:" + scoreColor(+x.skor || 0), text: x.skor || "-" })]),
            UI.el("div", { class: "sub", text: x.posisi || "" }),
            UI.el("div", { class: "row gap8", style: "margin-top:5px" }, [UI.el("button", { class: "btn btn-ghost btn-sm", text: "Pindah", onclick: function () { move(x); } }), UI.el("button", { class: "btn btn-ghost btn-sm", text: "Edit", onclick: function () { edit(x); } })])
          ]));
        });
        grid.appendChild(col);
      });
      board.appendChild(grid);
    }
    function move(x) {
      var opts = STAGES.map(function (s) { var b = UI.el("button", { class: "btn btn-sm " + (s[0] === x.status ? "btn-primary" : "btn-ghost"), text: s[1], style: "margin:4px" }); b.onclick = function () { var d = data(); var t = d.filter(function (y) { return y.id === x.id; })[0]; if (t) t.status = s[0]; Store.set("rek_pipeline", d); m.close(); render(); UI.toast("Ke " + s[1], "ok"); }; return b; });
      var m = UI.modal("Pindah: " + x.nama, UI.el("div", { class: "row wrap" }, opts));
    }
    function edit(x) {
      var isNew = !x; x = x || { id: uid(), nama: "", posisi: "", skor: 70, status: "lamar", t: Date.now() };
      function f(l, v, ph, ty) { var i = UI.el("input", { class: "input", placeholder: ph || "", type: ty || "text" }); i.value = v; return { el: UI.el("label", { class: "fld" }, [UI.el("span", { text: l }), i]), i: i }; }
      var fn = f("Nama kandidat", x.nama, "Andi");
      var fp = f("Posisi", x.posisi, "Admin Sosmed");
      var fs = f("Skor (0-100)", x.skor || "", "70", "number");
      var save = UI.el("button", { class: "btn btn-primary", text: "Simpan" });
      var del = isNew ? UI.el("span") : UI.el("button", { class: "btn btn-ghost", text: "Hapus" });
      var m = UI.modal(isNew ? "Kandidat baru" : "Edit kandidat", UI.el("div", {}, [fn.el, fp.el, fs.el, UI.el("div", { class: "set-foot", style: "justify-content:space-between" }, [del, save])]));
      save.onclick = function () { x.nama = fn.i.value.trim(); x.posisi = fp.i.value.trim(); x.skor = Math.min(100, +fs.i.value || 0); if (!x.nama) { UI.toast("Nama wajib", "err"); return; } var d = data(); var idx = -1; d.forEach(function (y, i) { if (y.id === x.id) idx = i; }); if (idx >= 0) d[idx] = x; else d.push(x); Store.set("rek_pipeline", d); m.close(); UI.toast("Tersimpan", "ok"); render(); };
      if (!isNew) del.onclick = function () { Store.set("rek_pipeline", data().filter(function (y) { return y.id !== x.id; })); m.close(); render(); };
    }
    render();
  }
  Shell.register({ id: "pipeline", nama: "Pipeline", ikon: "◈", sep: true, mount: mount });
})();
