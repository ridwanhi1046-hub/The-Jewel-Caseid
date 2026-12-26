# The Jewel Case ID — Landing Page UMKM

Landing page statis untuk usaha box dan display perhiasan **The Jewel Case ID**, dengan konsep **Modern Premium Elegant** dan palet cream–gold.

## Fitur

- Tampilan responsif untuk desktop, tablet, dan ponsel.
- Navigasi Bootstrap 5 dengan menu mobile.
- Hero section menggunakan gambar referensi yang diberikan.
- Bagian koleksi: Ring Box, Necklace Display, Earring Display, dan Jewelry Packaging.
- Empat foto produk ilustratif bergaya studio premium dalam format WebP di folder `images/products/` (dibuat dengan AI, bukan foto produk asli toko).
- Bagian tentang brand, cara pemesanan, dan formulir pertanyaan.
- Tombol WhatsApp langsung ke **087720826583** serta kanal Google Maps, Shopee, Tokopedia dan TikTok.
- Tombol kategori mengisi pilihan produk pada formulir secara otomatis.
- Formulir menyusun pesan dan mengarahkannya ke WhatsApp (tanpa database).
- Animasi scroll ringan dan dukungan `prefers-reduced-motion`.

## Struktur folder

```text
the-jewel-case-id-landing-page/
├── index.html
├── README.md
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
└── images/
    ├── favicon.svg
    ├── hero-the-jewel-case-id.png
    ├── collection-ring-box.svg
    ├── collection-necklace-display.svg
    ├── collection-earring-display.svg
    ├── collection-packaging.svg
    └── products/
        ├── ring-box.webp
        ├── necklace-display.webp
        ├── earring-display.webp
        └── packaging.webp
```

## Cara menjalankan

1. Ekstrak ZIP ke folder yang diinginkan.
2. Buka `index.html` menggunakan browser.
3. Untuk pengembangan lokal, disarankan menjalankan folder melalui ekstensi **Live Server** di Visual Studio Code.

Website ini tidak membutuhkan database, PHP, Node.js, atau proses build. Bootstrap 5 dan Google Fonts dimuat melalui CDN, sehingga koneksi internet diperlukan agar seluruh font dan stylesheet CDN tampil sempurna.

## Konfigurasi kontak dan marketplace

Nomor WhatsApp bisnis **087720826583** sudah aktif dalam format internasional `6287720826583`. Tombol chat langsung dan formulir pertanyaan menggunakan nomor ini.

Untuk mengubah tujuan, edit `WHATSAPP_NUMBER` dan objek `STORE_LINKS` di bagian awal `assets/js/script.js`.

- `maps`: ganti dengan tautan Google Maps resmi lokasi toko.
- `shopee`: ganti dengan tautan profil toko Shopee.
- `tokopedia`: ganti dengan tautan profil toko Tokopedia.
- `tiktok`: ganti dengan tautan profil TikTok.

**Penting:** URL resmi dan alamat toko belum diberikan, sehingga keempat kanal tersebut memakai pencarian nama “The Jewel Case ID”. Ketika URL resmi telah tersedia, perbarui nilai pada `STORE_LINKS`, atribut `href` cadangan di `index.html`, teks pada kartu kanal, dan hapus keterangan tautan sementara. Jangan mempublikasikan lokasi atau akun yang belum dikonfirmasi.

## Upload ke hosting

1. Ekstrak ZIP.
2. Upload **isi** folder `the-jewel-case-id-landing-page/` (index.html, assets, images) ke document root hosting, misalnya `public_html/`.
3. Pastikan domain mengarah ke hosting dan buka halaman melalui HTTPS.
4. Tes pada desktop dan ponsel, termasuk tombol WhatsApp serta tautan toko.

Tidak perlu menginstal database atau menjalankan build.

## Mengubah konten

- **Nama, deskripsi, navigasi, dan isi halaman:** edit `index.html`.
- **Warna, tipografi, ukuran, dan layout:** edit `assets/css/style.css`. Variabel warna utama tersedia di bagian `:root`.
- **Perilaku formulir dan interaksi:** edit `assets/js/script.js`.
- **Gambar utama:** ganti `images/hero-the-jewel-case-id.png` dengan gambar produk atau foto brand milik toko. Pertahankan nama file agar referensi HTML tetap sesuai, atau sesuaikan `src` pada `index.html`.
- **Foto koleksi:** ganti file WebP pada folder `images/products/` dengan foto produk asli. Pertahankan nama file atau sesuaikan atribut `src` pada HTML. File SVG versi awal tetap tersedia sebagai aset cadangan.

## Catatan

- Foto produk merupakan visual ilustratif hasil AI, bukan foto barang yang benar-benar tersedia. Konten koleksi pada halaman merupakan kategori contoh untuk presentasi landing page. Konfirmasi ketersediaan, ukuran, harga, dan detail produk sebelum dipublikasikan sebagai katalog resmi.
- Website tidak menyimpan data pelanggan. Formulir hanya menyiapkan pesan WhatsApp di sisi browser.
- Belum ada integrasi pembayaran, dashboard admin, analitik, atau database.
