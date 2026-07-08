/* seed.js — data contoh HR/rekrutmen realistis. */
window.SEED = function (Store, Brain) {
  var DAY = 864e5, now = Date.now();
  function uid(n) { return "s" + n + Math.random().toString(36).slice(2, 5); }
  Brain.set({ bisnis: { nama: "PT Karya Digital", niche: "Startup teknologi", produk: ["Aplikasi", "Jasa digital"], target: "-", lokasi: "Jakarta" }, voice: { tone: "profesional & ramah", sapaan: "Anda", contoh: "" }, riwayat: [] });

  Store.set("rek_pipeline", [
    { id: uid(1), nama: "Andi Pratama", posisi: "Admin Sosmed", skor: 88, status: "interview", t: now - 3 * DAY },
    { id: uid(2), nama: "Siti Rahma", posisi: "Admin Sosmed", skor: 74, status: "screening", t: now - 2 * DAY },
    { id: uid(3), nama: "Budi Santoso", posisi: "Content Writer", skor: 82, status: "interview", t: now - 4 * DAY },
    { id: uid(4), nama: "Maya Putri", posisi: "Content Writer", skor: 91, status: "offer", t: now - 6 * DAY },
    { id: uid(5), nama: "Reza Fadli", posisi: "Admin Sosmed", skor: 55, status: "tolak", t: now - 5 * DAY },
    { id: uid(6), nama: "Dewi Lestari", posisi: "Customer Service", skor: 79, status: "lamar", t: now - 1 * DAY }
  ]);
  Store.set("rek_jadwalint", [
    { id: uid(7), kandidat: "Andi Pratama", posisi: "Admin Sosmed", tanggal: now + 1 * DAY, jam: "10:00" },
    { id: uid(8), kandidat: "Budi Santoso", posisi: "Content Writer", tanggal: now + 3 * DAY, jam: "14:00" }
  ]);
  Store.set("rek_onboarding", [
    { id: uid(9), nama: "Maya Putri", posisi: "Content Writer", langkah: [
      { text: "Tanda tangan kontrak", done: true }, { text: "Setup email & akun", done: true }, { text: "Pengenalan tim", done: true },
      { text: "Briefing SOP & tools", done: false }, { text: "Akses sistem/aplikasi", done: false }, { text: "Target 30 hari pertama", done: false }, { text: "Jadwal review minggu-1", done: false }
    ] },
    { id: uid(10), nama: "Fajar Nugroho", posisi: "Developer", langkah: [
      { text: "Tanda tangan kontrak", done: true }, { text: "Setup email & akun", done: true }, { text: "Pengenalan tim", done: true },
      { text: "Briefing SOP & tools", done: true }, { text: "Akses sistem/aplikasi", done: true }, { text: "Target 30 hari pertama", done: true }, { text: "Jadwal review minggu-1", done: false }
    ] }
  ]);
  Store.set("rek_evaluasi", [
    { id: uid(11), nama: "Maya Putri", posisi: "Content Writer", kriteria: [
      { nama: "Keahlian teknis", skor: 90 }, { nama: "Komunikasi", skor: 95 }, { nama: "Sikap & attitude", skor: 90 }, { nama: "Pengalaman relevan", skor: 85 }, { nama: "Kecocokan budaya", skor: 95 }
    ] },
    { id: uid(12), nama: "Andi Pratama", posisi: "Admin Sosmed", kriteria: [
      { nama: "Keahlian teknis", skor: 85 }, { nama: "Komunikasi", skor: 90 }, { nama: "Sikap & attitude", skor: 88 }, { nama: "Pengalaman relevan", skor: 80 }, { nama: "Kecocokan budaya", skor: 92 }
    ] }
  ]);
};
