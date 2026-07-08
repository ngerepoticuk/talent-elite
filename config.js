/* REBRAND DI SINI SAJA. Tema "Quiet Premium Dark" — aksen INDIGO (HR/korporat). */
window.APP = {
  id: "Talent Elite",
  nama: "Talent Elite",
  tagline: "Rekrutmen lebih cepat dengan AI",
  logo: "",
  modul: ["pipeline", "jadwalint", "evaluasi", "onboarding", "jobdesc", "screening", "email"],
  ai: { provider: "gemini", model: "gemini-2.0-flash" },
  tema: {
    theme: "dark", glass: false, accent: "#818cf8",
    vars: {
      "--bg": "#0b0d14", "--surface": "#12141f", "--surface2": "#191c2a", "--ink": "#eaeaf6", "--muted": "#83879b",
      "--primary": "#818cf8", "--primary-deep": "#4f46e5", "--on-primary": "#0a0b18", "--accent": "#a5b4fc", "--brass": "#7a7e94",
      "--line": "#22253a", "--line2": "#30344d", "--ok": "#4ade80", "--warn": "#fbbf24", "--danger": "#f87171", "--radius": "12px",
      "--font-d": '"Sora", sans-serif', "--font-b": '"Hanken Grotesk", sans-serif', "--font-m": '"JetBrains Mono", monospace'
    }
  }
};
