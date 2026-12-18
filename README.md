# TV Display – versi Vercel

## Isi folder
- `index.html` → halaman untuk TV
- `admin.html` → editor drag and drop (hasilnya berupa file `config.json`)
- `config.json` → semua pengaturan dan daftar video
- `media/` → logo dan file video
- `vercel.json` → pengaturan cache (jangan dihapus)

## Cara deploy (lewat GitHub, paling mudah)
1. Buat repository baru di github.com (misal `tv-display`).
2. Klik **Add file → Upload files**, seret SEMUA isi folder ini (bukan zip-nya), lalu **Commit**.
3. Di vercel.com klik **Add New → Project**, pilih repository tadi, lalu **Deploy**. Framework Preset: **Other**. Kosongkan Build Command dan Output Directory.
4. Buka alamat `https://NAMA-ANDA.vercel.app/` di TV.

## Cara deploy (lewat terminal)
```
npm i -g vercel
cd tv-signage-vercel
vercel --prod
```

## Mengubah tampilan
1. Buka `https://NAMA-ANDA.vercel.app/admin.html`, atur zona lalu klik **Simpan** (mengunduh `config.json`).
2. Di GitHub, buka `config.json` → ikon pensil → tempel isi file baru → **Commit**.
3. Vercel deploy otomatis (sekitar 30–60 detik), lalu TV ikut berubah dalam maksimal 30 detik setelahnya.

## Menambah video
- **File sendiri:** unggah ke folder `media/` di GitHub (misal `media/profil.mp4`), lalu di admin tambahkan `media/profil.mp4`.
- **Link ke server lain:** di admin tempel `https://…/video.mp4`.
- **YouTube:** di admin tempel link YouTube (TV harus online).

Catatan: Vercel membatasi ukuran file dan total deploy (sekitar 100 MB di paket gratis, cek batas terbaru di dokumentasi Vercel), dan GitHub menolak file di atas 100 MB. Untuk video besar, taruh di hosting video lain dan tempel link-nya. Format yang disarankan: MP4 (H.264 + AAC), 1920×1080, bitrate 4–8 Mbps.

## Di TV / MiniPC
```
chrome --kiosk --autoplay-policy=no-user-gesture-required https://NAMA-ANDA.vercel.app/
```
Klik dua kali untuk fullscreen. Video diputar tanpa suara karena aturan autoplay browser.
