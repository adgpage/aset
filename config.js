// ============================================================
//  PENGATURAN APLIKASI ASET
// ============================================================
var APP_CONFIG = {
  id:         "aset",
  nama:       "ASET",
  subjudul:   "Sistem Manajemen Aset dan Inventaris",
  url:        "https://script.google.com/macros/s/AKfycbyEZefmSE2IOffE50VZdabSmzzlXH_Q00LxvKWgoxwznVL8_FUIqVDKfaxwzUZfMBKD8A/exec",            // GANTI dengan URL /exec aplikasi Aset
  warnaUtama: "#c88a0a",
  warnaAksen: "#e6b84a",
  banner:     45,                         // sesuaikan jika header terpotong / banner Google masih terlihat
  settle:     4000,

  teruskanParameter: true,                // ?kode=... dan ?p=... pada alamat shell diteruskan ke aplikasi
  tema:       "terang",
  cssVars: {
    "--bg1": "#fff6e0", "--bg2": "#ffffff",
    "--ink": "#3b2a05", "--muted": "#8a7650", "--track": "#f1e3bd",
    "--glow": "rgba(224,165,38,.30)", "--shadow": "rgba(200,138,10,.28)",
    "--btn-text": "#2b1d03",
    "--box-w": "190px", "--box-h": "215px", "--logo-w": "140px", "--logo-h": "176px"
  },

  logoSplash: "icons/logo-splash.png",    // logo ASET (dengan teks) di layar pembuka
  manifestPc:  "",                        // kosong = ikon instal di PC sama dengan HP (logo ASET)
  versi:      4
};
