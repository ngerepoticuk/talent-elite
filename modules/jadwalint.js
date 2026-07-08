/* jadwalint.js — Jadwal Interview. Reminder sesi terdekat. */
(function () {
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function dleft(t) { return Math.ceil((t - Date.now()) / 864e5); }

  function mount(view, ctx) {
    view.appendChild(UI.el("div", { class: "view-head" }, [
      UI.el("div", {}, [UI.el("div", { class: "kick", text: "Interview" }), UI.el("h1", { class: "h1", text: "Jadwal Interview" }), UI.el("div", { class: "sub", text: "Atur sesi wawancara, jangan ada yang terlewat." })]),
      UI.el("button", { class: "btn btn-primary btn-sm", text: "+ Jadwal", onclick: function () { edit(null); } })
    ]));
    var insWrap = UI.el("div"); view.appendChild(insWrap);
    var listWrap = UI.el("div", { class: "panel mt16" }); view.appendChild(listWrap);
    function data() { return Store.get("rek_jadwalint", []).sort(function (a, b) { return (a.tanggal || 0) - (b.tanggal || 0); }); }

    function render() {
      UI.clear(insWrap); UI.clear(listWrap);
      var d = data();
      if (!d.length) { listWrap.appendChild(UI.el("div", { class: "empty", html: "Belum ada jadwal interview.<br>Tambah sesi (kandidat, tanggal, jam) — sesi terdekat diingatkan otomatis." })); return; }
      var upcoming = d.filter(function (x) { return x.tanggal && x.tanggal >= Date.now() - 864e5; });
      if (upcoming[0] && dleft(upcoming[0].tanggal) <= 2) insWrap.appendChild(UI.el("div", { class: "insight mb16", style: "border-left:3px solid var(--brass)" }, [UI.el("div", { class: "ic-emoji", style: "color:var(--brass)", text: "◷" }), UI.el("div", { style: "flex:1;font-size:14px", text: "Interview terdekat: " + upcoming[0].kandidat + " (" + (dleft(upcoming[0].tanggal) <= 0 ? "hari ini" : dleft(upcoming[0].tanggal) + " hari") + " " + (upcoming[0].jam || "") + "). Siapkan pertanyaan." })]));
      listWrap.appendChild(UI.el("div", { class: "kick mb16", text: "Daftar interview" }));
      d.forEach(function (x) {
        var dl = x.tanggal ? dleft(x.tanggal) : null;
        listWrap.appendChild(UI.el("div", { class: "flex between center", style: "padding:11px 0;border-bottom:1px solid var(--line)" }, [
          UI.el("div", {}, [UI.el("b", { style: "font-size:14px", text: x.kandidat }), UI.el("span", { class: "sub", text: " · " + (x.posisi || "") }), UI.el("div", { class: "sub", text: (x.tanggal ? new Date(x.tanggal).toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "short" }) : "") + (x.jam ? " " + x.jam : "") + (dl != null ? (dl < 0 ? " · selesai" : dl === 0 ? " · hari ini" : " · " + dl + "h lagi") : "") })]),
          UI.el("button", { class: "btn btn-ghost btn-sm", text: "Edit", onclick: function () { edit(x); } })
        ]));
      });
    }
    function edit(x) {
      var isNew = !x; x = x || { id: uid(), kandidat: "", posisi: "", tanggal: Date.now() + 864e5, jam: "10:00" };
      function f(l, v, ph, ty) { var i = UI.el("input", { class: "input", placeholder: ph || "", type: ty || "text" }); i.value = v; return { el: UI.el("label", { class: "fld" }, [UI.el("span", { text: l }), i]), i: i }; }
      var fk = f("Kandidat", x.kandidat, "Andi");
      var fp = f("Posisi", x.posisi, "Admin Sosmed");
      var fd = f("Tanggal", x.tanggal ? new Date(x.tanggal).toISOString().slice(0, 10) : "", "", "date");
      var fj = f("Jam", x.jam, "", "time");
      var sv = UI.el("button", { class: "btn btn-primary", text: "Simpan" });
      var del = isNew ? UI.el("span") : UI.el("button", { class: "btn btn-ghost", text: "Hapus" });
      var m = UI.modal(isNew ? "Jadwal baru" : "Edit jadwal", UI.el("div", {}, [fk.el, fp.el, fd.el, fj.el, UI.el("div", { class: "set-foot", style: "justify-content:space-between" }, [del, sv])]));
      sv.onclick = function () { x.kandidat = fk.i.value.trim(); x.posisi = fp.i.value.trim(); x.tanggal = fd.i.value ? new Date(fd.i.value).getTime() : null; x.jam = fj.i.value; if (!x.kandidat) { UI.toast("Isi kandidat", "err"); return; } var d = Store.get("rek_jadwalint", []); var idx = -1; d.forEach(function (y, i) { if (y.id === x.id) idx = i; }); if (idx >= 0) d[idx] = x; else d.push(x); Store.set("rek_jadwalint", d); m.close(); UI.toast("Tersimpan", "ok"); render(); };
      if (!isNew) del.onclick = function () { Store.set("rek_jadwalint", Store.get("rek_jadwalint", []).filter(function (y) { return y.id !== x.id; })); m.close(); render(); };
    }
    render();
  }
  Shell.register({ id: "jadwalint", nama: "Interview", ikon: "", sep: true, mount: mount });
})();
