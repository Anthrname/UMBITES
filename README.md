# UMBITES Website (Official Brand Landing Page & WhatsApp Order System)

Website resmi untuk brand **UMBITES (UMBITE Snack Bar)**: *"A Carbo Bite, Powered by Local Roots"*.

Dibangun dengan desain responsif, modern, dan selaras dengan identitas visual serta materi promosi UMBITE (warna Deep Royal Purple, Warm Amber Gold, dan Milk Cream).

---

## 🌟 Fitur Unggulan Website (100x Cooler Experience)

1. **Brand Identity & Story ("Meet UMBITE")**:
   - Tagline: *"A Carbo Bite, Powered by Local Roots"* & *"Local Roots, Modern Bites"*.
   - Filosofi penggunaan 100% umbi lokal Indonesia (Ubi Ungu, Ubi Cilembu, Kentang) untuk camilan praktis berenergi.
   - Pilar keunggulan: **Bahan Umbi Lokal (Support Local)**, **Praktis Dibawa**, dan **Porsi Pas**.

2. **Menu 3 Varian Signature ("Three Bites, Three Variants")**:
   - **Ubi Ungu**: Rp 7.500 / pcs (Kaya antosianin alami & topping kacang mete utuh).
   - **Ubi Cilembu**: Rp 7.500 / pcs (Manis alami legit karamel madu khas Cilembu).
   - **Kentang**: Rp 7.500 / pcs (Gurih-manis bertenaga dengan taburan biji wijen & biji bunga matahari).
   - Paket Spesial: **Triple Bite Pack (3 Pcs)**: Rp 20.000 (Hemat Rp 2.500) dan **Energy Box (6 Pcs)**: Rp 38.000 (Hemat Rp 7.000).

3. **🎮 Interactive "Taste Mood Picker" (Fun Game)**:
   - Pengunjung dapat memilih suasana hati / mood ngemil (Manis Lembut, Legit Karamel, Gurih Mantap, Cobain Semua).
   - Sistem otomatis menyorot dan menggoyangkan (*wobble bounce*) kartu varian terkait dengan rekomendasi rasa.

4. **📦 Interactive Custom Box Builder ("Rakit Box UMBITE Impianmu")**:
   - Visualisasi 6 slot box interaktif yang terisi saat memilih varian.
   - Progress bar real-time dan perhitungan paket hemat Rp 38.000.
   - 1-Klik order langsung racikan custom box ke WhatsApp.

5. **🎡 Lucky Bite Wheel (Minigame Roda Keberuntungan)**:
   - Roda putar interaktif dengan hadiah diskon, tester gratis di booth, stiker pack, dan voucher.
   - Kode voucher yang dimenangkan otomatis terintegrasi ke dalam pesan WhatsApp pemesanan!

6. **⚡ Smart Activity & Energy Calculator**:
   - Menghitung kebutuhan kalori dan porsi bar UMBITE berdasarkan aktivitas (Workout, Kerja/Belajar, Traveling, Santai) dan durasi jam.

7. **📊 Nutri & Quality Comparison Matrix**:
   - Tabel komparasi keunggulan UMBITE dibanding keripik gorengan dan snack bar impor konvensional.

8. **⭐ Verified Foodie Customer Reviews**:
   - Testimoni nyata dengan rating bintang dari mahasiswa, pelari, dan profesional.

9. **🔊 Synthesized Web Audio FX**:
   - Efek suara renyah (*crunch bite*), letupan (*pop*), dan kemenangan (*victory chime*) yang disintesis langsung via Web Audio API tanpa perlu file eksternal.
   - Dilengkapi tombol kendali Sound FX di navbar.

10. **Fitur Pemesanan Interaktif WhatsApp (`wa.me/6281398085183`)**:
    - Pengatur jumlah pesanan (+ / -) untuk setiap varian.
    - Kalkulasi subtotal otomatis secara real-time (IDR).
    - Form data pemesan (Nama, No. WhatsApp, Metode Ambil di Booth / Delivery ke Rumah, Catatan, Voucher).
    - **Live WhatsApp Message Preview**: Tampilan pesan rapi sebelum dikirim.
    - Tombol 1-klik yang langsung mengarahkan ke WhatsApp dengan format terstruktur.

11. **Highlight Event Pop-Up Booth (Festival Citylink Bandung)**:
    - Lokasi: **Main Atrium, Ground Floor (GF), Festival Citylink Mall, Bandung - Tenant No. 20**.
    - Periode: **27–29 November 2026**.
    - Dilengkapi **Live Countdown Timer**, rute Google Maps, dan voucher VIP Tester Gratis di booth.

---

## 📂 Struktur File

```
c:\UMBITE\
├── index.html                  # Halaman utama website (HTML5 semantic)
├── css\
│   └── style.css               # Styling lengkap, warna palet brand, animasi, & responsive layout
├── js\
│   └── main.js                 # Logika keranjang belanja, kalkulator harga, format WhatsApp & interaktivitas
├── images\                     # Aset foto, poster, varian, dan logo resmi yang telah dioptimasi
│   ├── crop-logo.jpg
│   ├── hero-modern-bites.jpg
│   ├── meet-umbite.jpg
│   ├── crop-variant-ungu.jpg
│   ├── crop-variant-cilembu.jpg
│   ├── crop-variant-kentang.jpg
│   ├── crop-three-variants-band.jpg
│   ├── crop-purple-plate.jpg
│   ├── crop-why-umbite.jpg
│   ├── event-citylink.jpg
│   └── artistic-texture.jpg
└── README.md
```

---

## 🚀 Cara Menjalankan / Membuka Website

### Cara 1: Buka Langsung di Browser
Cukup klik ganda (double click) file `index.html` pada folder `c:\UMBITE`, atau buka browser favorit kamu (Chrome, Edge, Firefox) dan masukkan alamat:
```
file:///c:/UMBITE/index.html
```

### Cara 2: Menjalankan Local Web Server (Opsional)
Jika ingin menjalankan server lokal menggunakan Node.js:
```bash
npx serve c:\UMBITE
```
Lalu buka alamat `http://localhost:3000` di browser.
