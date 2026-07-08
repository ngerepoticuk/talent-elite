/* evaluasi.js — Penilaian kandidat/karyawan. Skor per kriteria, total,
   rekomendasi otomatis, bandingkan. */
(function () {
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  var KRIT = ["Keahlian teknis", "Komunikasi", "Sikap & attitude", "Pengalaman relevan", "Kecocokan budaya"];

  function mount(view, ctx) {
    view.appendChild(UI.el("div", { class: "view-head" }, [
      UI.el("div", {}, [UI.el("div", { class: "kick", text: "Evaluasi" }), UI.el("h1", { class: "h1", text: "Penilaian Kandidat" }), UI.el("div", { class: "sub", text: "Nilai per kriteria, dapat skor & rekomendasi objektif." })]),
      UI.el("button", { class: "btn btn-primary btn-sm", text: "+ Penilaian", onclick: function () { edit(null); } })
    ]));
    var listWrap = UI.el("div"); view.appendChild(listWrap);
    function data() { return Store.get("rek_evaluasi", []); }
    function avg(e) { var k = e.kriteria || []; return k.length ? Math.round(k.reduce(function (s, x) { return s + (+x.skor || 0); }, 0) / k.length) : 0; }
    function rekom(a) { return a >= 80 ? ["Sangat direkomendasikan", "var(--ok)"] : a >= 65 ? ["Direkomendasikan", "var(--primary)"] : a >= 50 ? ["Dipertimbangkan", "var(--brass)"] : ["Belum sesuai", "var(--warn)"]; }

    function render() {
      UI.clear(listWrap);
      var d = data().slice().sort(function (a, b) { return avg(b) - avg(a); });
      if (!d.length) { listWrap.appendChild(UI.el("div", { class: "panel" }, [UI.el("div", { class: "empty", html: "Belum ada penilaian.<br>Nilai kandidat per kriteria (1–100) — app hitung skor total + rekomendasi & urutkan terbaik." })])); return; }
      d.forEach(function (e, rank) {
        var a = avg(e); var r = rekom(a);
        var box = UI.el("div", { class: "panel mb16" }, [
          UI.el("div", { class: "flex between center" }, [
            UI.el("div", {}, [rank === 0 && a >= 65 ? UI.el("span", { text: "🏆 " }) : UI.el("span"), UI.el("b", { style: "font-size:15px", text: e.nama }), UI.el("span", { class: "sub", text: e.posisi ? " · " + e.posisi : "" })]),
            UI.el("div", { class: "row gap8 center" }, [UI.el("span", { class: "h1", style: "font-size:24px;color:" + r[1], text: a }), UI.el("span", { class: "pill", style: "background:color-mix(in srgb," + r[1] + " 16%,transparent);color:" + r[1], text: r[0] }), UI.el("button", { class: "btn btn-ghost btn-sm", text: "Edit", onclick: function () { edit(e); } })])
          ])
        ]);
        (e.kriteria || []).forEach(function (k) {
          box.appendChild(UI.el("div", { style: "margin-top:10px" }, [
            UI.el("div", { class: "flex between center" }, [UI.el("span", { style: "font-size:13px", text: k.nama }), UI.el("span", { class: "mono", style: "font-size:12px", text: (k.skor || 0) + "/100" })]),
            UI.el("div", { style: "height:5px;border-radius:6px;background:var(--line);margin-top:4px;overflow:hidden" }, [UI.el("div", { style: "height:100%;width:" + (k.skor || 0) + "%;background:var(--accent)" })])
          ]));
        });
        listWrap.appendChild(box);
      });
    }
    function edit(e) {
      var isNew = !e; e = e ? JSON.parse(JSON.stringify(e)) : { id: uid(), nama: "", posisi: "", kriteria: KRIT.map(function (k) { return { nama: k, skor: 70 }; }) };
      var fn = UI.el("input", { class: "input", placeholder: "Nama kandidat" }); fn.value = e.nama;
      var fp = UI.el("input", { class: "input", placeholder: "Posisi" }); fp.value = e.posisi;
      var rows = UI.el("div");
      e.kriteria.forEach(function (k) {
        var val = UI.el("span", { class: "mono", style: "min-width:40px;text-align:right", text: k.skor + "" });
        var sl = UI.el("input", { type: "range", min: "0", max: "100", step: "5", value: k.skor, style: "flex:1" });
        sl.oninput = function () { k.skor = +sl.value; val.textContent = sl.value; };
        rows.appendChild(UI.el("div", { style: "margin-bottom:12px" }, [UI.el("div", { style: "font-size:13px;margin-bottom:5px", text: k.nama }), UI.el("div", { class: "flex center gap8" }, [sl, val])]));
      });
      var sv = UI.el("button", { class: "btn btn-primary", text: "Simpan" });
      var del = isNew ? UI.el("span") : UI.el("button", { class: "btn btn-ghost", text: "Hapus" });
      var m = UI.modal(isNew ? "Penilaian baru" : "Edit penilaian", UI.el("div", {}, [UI.el("label", { class: "fld" }, [UI.el("span", { text: "Nama" }), fn]), UI.el("label", { class: "fld" }, [UI.el("span", { text: "Posisi" }), fp]), UI.el("div", { class: "fld" }, [UI.el("span", { text: "Skor per kriteria" }), rows]), UI.el("div", { class: "set-foot", style: "justify-content:space-between" }, [del, sv])]), { wide: true });
      sv.onclick = function () { e.nama = fn.value.trim(); e.posisi = fp.value.trim(); if (!e.nama) { UI.toast("Nama wajib", "err"); return; } var d = data(); var idx = -1; d.forEach(function (y, i) { if (y.id === e.id) idx = i; }); if (idx >= 0) d[idx] = e; else d.push(e); Store.set("rek_evaluasi", d); m.close(); UI.toast("Tersimpan", "ok"); render(); };
      if (!isNew) del.onclick = function () { Store.set("rek_evaluasi", data().filter(function (y) { return y.id !== e.id; })); m.close(); render(); };
    }
    render();
  }
  Shell.register({ id: "evaluasi", nama: "Evaluasi", ikon: "", sep: true, mount: mount });
})();
