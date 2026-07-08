/* v5.js — Pusat Pengingat REKRUT: interview terdekat & kandidat macet. */
(function () {
  if (!window.Remind) return;
  Remind.provide(function () {
    var out = [];
    (Store.get("rek_jadwalint", []) || []).forEach(function (j) {
      var d = Remind.daysTo(j.tanggal);
      if (d != null && d >= 0 && d <= 1) out.push({
        icon: "calendar-time", level: d === 0 ? "danger" : "warn",
        text: "Interview " + j.kandidat, sub: (j.posisi || "") + " · " + (d === 0 ? "HARI INI" : "besok") + " " + (j.jam || ""),
        go: "jadwalint", label: "Siapkan"
      });
    });
    (Store.get("rek_pipeline", []) || []).forEach(function (k) {
      if (k.status !== "hired" && k.status !== "tolak" && Date.now() - k.t > 7 * 864e5) out.push({
        icon: "user-search", level: "info", text: k.nama + " macet di " + k.status,
        sub: "Sudah " + Math.floor((Date.now() - k.t) / 864e5) + " hari — kabari kandidat", go: "pipeline", label: "Buka"
      });
    });
    return out;
  });
})();
