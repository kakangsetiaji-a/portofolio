# portofolio Dyral

Website portfolio personal dengan tema dark mode luar angkasa, dibangun dengan React + Vite, Tailwind CSS, dan Framer Motion.

## Fitur
- Background starfield animasi (canvas) dengan bintang berkedip dan shooting star sesekali
- Navbar melayang di tengah atas dengan efek glow biru dan indikator tab aktif
- Hero dengan nama besar dan teks mengetik bergantian ("Junior Developer", "Tech Enthusiast", dst.)
- Section About Me: visual profil, statistik animasi (count-up), riwayat pendidikan & pengalaman
- Section Portfolio dengan tab Projects / Certificates / Tech Stack
- Section Kontak dengan form dan link sosial media
- Warna aksen utama: `#2c67ed`

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

## Build untuk produksi

```bash
npm run build
npm run preview
```

Hasil build ada di folder `dist/`.

## Kustomisasi
- Ubah data pribadi (nama, pendidikan, pengalaman, proyek, sertifikat, tech stack, sosial media) di `src/data.js`
- Ubah warna aksen di `tailwind.config.js` pada bagian `colors.accent`
- Ganti foto profil: ganti komponen `ProfileVisual` di `src/components/About.jsx` dengan tag `<img>` jika kamu punya foto asli
