# FazoreCraft Indonesia - Server Minecraft Bedrock Premium Website

Website resmi komunitas **FazoreCraft Indonesia**, sebuah server Minecraft Bedrock Edition (MCBE) premium paling seru di Indonesia. Didesain dengan antarmuka modern bernuansa twilight gelap, performa tinggi, dan optimasi SEO mendalam untuk dipublikasikan langsung ke **Vercel**, **GitHub**, atau platform hosting statis lainnya.

---

## 🌟 Fitur Unggulan Website
- **Aesthetic Minecraft Twilight Theme**: Desain retro-modern premium dengan perpaduan latar belakang ungu gelap, efek kaca blur (glassmorphic), dan kartu visual launcher.
- **Dynamic Header Navigation**: Menu navigasi adaptif cerdas yang otomatis beralih warna teks (gelap/terang) sesuai posisi scroll di atas latar belakang hero yang gelap.
- **Copy-to-Clipboard Server Info**: Pemain dapat dengan mudah menyalin alamat IP (`play.fazorecraft.xyz`) dan Port (`19132`) dengan satu klik.
- **Responsive Layout**: Responsif penuh mulai dari perangkat smartphone (Android/iOS) hingga desktop monitor ultra-lebar.
- **Developer Network Integration**: Terintegrasi langsung dengan API eksternal untuk melacak detail pengembang, portofolio, grup WhatsApp, dan platform sosial komunitas.
- **SEO & Social Share Ready**: Dilengkapi tag meta SEO mendalam, struktur Sitemap.xml, file Robots.txt, Open Graph (WhatsApp, Discord, Facebook), dan Twitter Cards.

---

## 🚀 Panduan Deploy Cepat

### 1. Ekspor ke GitHub
Anda dapat mengekspor seluruh proyek ini langsung ke repositori GitHub baru atau yang sudah ada melalui menu **Settings** di AI Studio.

### 2. Deploy ke Vercel (Rekomendasi)
Situs ini telah dilengkapi dengan file konfigurasi `/vercel.json` yang secara otomatis mengatur penanganan Single Page Application (SPA).
1. Hubungkan akun GitHub Anda ke [Vercel](https://vercel.com).
2. Klik **Add New Project**, pilih repositori **FazoreCraft** Anda.
3. Vercel akan otomatis mengenali proyek berbasis **Vite** dan melakukan kompilasi.
4. Klik **Deploy**! Situs Anda akan langsung online dalam waktu kurang dari 1 menit.

---

## 🛠️ Pengembangan Lokal

Ikuti langkah-langkah di bawah untuk menjalankan website di komputer Anda:

```bash
# 1. Klon repositori dari GitHub Anda
git clone <url-repositori-anda>
cd <nama-folder-proyek>

# 2. Instal seluruh dependensi
npm install

# 3. Jalankan server pengembangan lokal
npm run dev

# 4. Bangun versi produksi (Build)
npm run build
```

---

## 📁 Struktur Berkas Utama
- `/src/components/Header.tsx` — Navigasi atas yang responsif & adaptif.
- `/src/components/Hero.tsx` — Layar utama dengan kartu launcher, detail server, dan salin info.
- `/src/components/GrubAndLapor.tsx` — Integrasi grup chat, rujukan komunitas, dan laporan.
- `/src/components/AboutAndDownload.tsx` — Panduan client download dan kompatibilitas versi Minecraft.
- `/public/robots.txt` & `sitemap.xml` — Konfigurasi mesin pencari (SEO).
- `/vercel.json` — Konfigurasi routing untuk deploy di platform Vercel.

---

## 🏆 Pengembang & Komunitas
- **Server Name**: FazoreCraft Indonesia
- **Website Utama**: [play.fazorecraft.xyz](https://play.fazorecraft.xyz)
- **Developer**: Ran Dev (Grup Pembuat Server & Portofolio Network)

---
*Dibuat dengan penuh dedikasi untuk memajukan Komunitas Minecraft Bedrock Edition di Indonesia.*
