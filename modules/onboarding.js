/* onboarding.js — Checklist Onboarding karyawan baru. Progress per orang. */
(function () {
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  var DEFAULT = ["Tanda tangan kontrak", "Setup email & akun", "Pengenalan tim", "Briefing SOP & tools", "Akses sistem/aplikasi", "Target 30 hari pertama", "Jadwal review minggu-1"];

  function mount(view, ctx) {
    view.appendChild(UI.el("div", { class: "view-head" }, [
      UI.el("div", {}, [UI.el("div", { class: "kick", text: "Onboarding" }), UI.el("h1", { class: "h1", text: "Onboarding Karyawan" }), UI.el("div", { class: "sub", text: "Pastikan karyawan baru lengkap & siap kerja." })]),
      UI.el("button", { class: "btn btn-primary btn-sm", text: "+ Karyawan", onclick: function () { tambah(); } })
    ]));
    var insWrap = UI.el("div"); view.appendChild(insWrap);
    var listWrap = UI.el("div", { class: "mt16" }); view.appendChild(listWrap);
    function data() { return Store.get("rek_onboarding", []); }
    function pct(o) { return o.langkah.length ? Math.round(o.langkah.filter(function (s) { return s.done; }).length / o.langkah.length * 100) : 0; }

    function render() {
      UI.clear(insWrap); UI.clear(listWrap);
      var d = data();
      if (!d.length) { listWrap.appendChild(UI.el("div", { class: "panel" }, [UI.el("div", { class: "empty", html: "Belum ada onboarding.<br>Tambah karyawan baru — checklist standar otomatis dibuat & bisa dicentang sampai 100%." })])); return; }
      var belum = d.filter(function (x) { return pct(x) < 100; });
      if (belum.length) insWrap.appendChild(UI.el("div", { class: "insight mb16", style: "border-left:3px solid var(--brass)" }, [UI.el("div", { class: "ic-emoji", style: "color:var(--brass)", text: "◷" }), UI.el("div", { style: "flex:1;font-size:14px", text: belum.length + " karyawan belum selesai onboarding: " + belum.slice(0, 3).map(function (x) { return x.nama; }).join(", ") + "." })]));
      d.forEach(function (x) {
        var p = pct(x);
        var box = UI.el("div", { class: "panel mb16" }, [
          UI.el("div", { class: "flex between center" }, [UI.el("div", {}, [UI.el("b", { style: "font-size:15px", text: x.nama }), UI.el("span", { class: "sub", text: x.posisi ? " · " + x.posisi : "" })]), UI.el("div", { class: "row gap8 center" }, [UI.el("span", { class: "pill " + (p === 100 ? "pill-accent" : "pill-primary"), text: p + "%" }), UI.el("button", { class: "btn btn-ghost btn-sm", text: "×", onclick: function () { Store.set("rek_onboarding", data().filter(function (y) { return y.id !== x.id; })); render(); } })])]),
          UI.el("div", { style: "height:7px;border-radius:6px;background:var(--line);margin:10px 0 14px;overflow:hidden" }, [UI.el("div", { style: "height:100%;width:" + p + "%;background:" + (p === 100 ? "var(--ok)" : "var(--primary)") })])
        ]);
        x.langkah.forEach(function (s, i) {
          box.appendChild(UI.el("label", { class: "flex center gap8", style: "padding:6px 0;cursor:pointer;font-size:14px" + (s.done ? ";opacity:.55;text-decoration:line-through" : "") }, [
            UI.el("input", { type: "checkbox", checked: s.done ? "checked" : null, onchange: function () { var dd = data(); var t = dd.filter(function (y) { return y.id === x.id; })[0]; if (t) t.langkah[i].done = !t.langkah[i].done; Store.set("rek_onboarding", dd); render(); } }),
            document.createTextNode(s.text)
          ]));
        });
        listWrap.appendChild(box);
      });
    }
    function tambah() {
      var n = UI.el("input", { class: "input", placeholder: "Nama karyawan" });
      var p = UI.el("input", { class: "input", placeholder: "Posisi" });
      var sv = UI.el("button", { class: "btn btn-primary", text: "Buat" });
      var m = UI.modal("Karyawan baru", UI.el("div", {}, [UI.el("p", { class: "hint", text: "Checklist onboarding standar otomatis dibuat." }), UI.el("label", { class: "fld" }, [UI.el("span", { text: "Nama" }), n]), UI.el("label", { class: "fld" }, [UI.el("span", { text: "Posisi" }), p]), UI.el("div", { class: "set-foot" }, [sv])]));
      sv.onclick = function () { if (!n.value.trim()) { UI.toast("Isi nama", "err"); return; } Store.push("rek_onboarding", { id: uid(), nama: n.value.trim(), posisi: p.value.trim(), langkah: DEFAULT.map(function (s) { return { text: s, done: false }; }) }); m.close(); UI.toast("Dibuat", "ok"); render(); };
    }
    render();
  }
  Shell.register({ id: "onboarding", nama: "Onboarding", ikon: "", mount: mount });
})();
