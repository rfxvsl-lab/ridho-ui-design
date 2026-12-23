---
name: local-ridho-ui-design
description: Standar desain UI Ridho untuk membangun, mengubah, dan mereview tampilan web/app apa pun — landing, dashboard user/admin, katalog, checkout, undangan, company profile. Gunakan skill ini setiap kali membuat halaman/komponen baru, mengubah layout/warna/tipografi, mereview website (punya sendiri atau orang lain), atau user mengeluh tampilan berantakan, nubruk, scroll jauh, AI slop, atau tidak presisi. Wajib verifikasi screenshot desktop + mobile 390px sebelum klaim beres.
---

# Standar UI Ridho

Standar ini hasil koreksi berulang user. Bukan selera generik. Kalau konflik dengan kebiasaan default, standar ini menang.

## Prinsip inti

1. **Presisi dan compact.** User OCD. Grid rata, spacing proporsional, alignment konsisten, tidak ada elemen nubruk/mepet/tumpang tindih. Ragu soal jarak = ukur, jangan kira-kira.
2. **Satu aksen warna.** Warna brand satu, CTA utama ikut warna brand. Badge netral; warna hanya untuk status yang benar-benar perlu. Tombol biru di brand oranye = salah.
3. **Hierarki encer itu gagal.** Satu CTA utama per layar. CTA yang sama jangan diulang di banner + header + hero. Kontrol header dipangkas; toggle masuk menu.
4. **Teks ringkas visual.** Tidak tembok paragraf. Label pendek, angka jelas, keterangan seperlunya. Daftar panjang diringkas dulu baru extend.
5. **Design tokens konsisten.** Halaman/fitur baru wajib ikut tema live: warna, radius, font, spacing, shadow yang sudah ada. Jangan invent gaya baru di tengah produk.
6. **Aset asli apa adanya.** Foto/referensi user dipakai persis. Draf generik tanpa aset asli jangan dikirim sebagai jadi. Fitur dari paket/referensi jangan diam-diam dibuang saat deploy; kalau ditahan, sampaikan pilihan sebelum/saat deploy.
7. **Anti AI slop.** Jalankan audit `local-avoid-ai-design` untuk pola generik. Animasi pakai `local-bang-motion` / `beui-animated-components` bila relevan. Prose pakai `local-no-ai-slop`.

## Layout

- Grid rata antar kartu/baris. Tinggi kartu sebaris sama; baris yang lebih tinggi sendiri karena deskripsi ekstra = rapikan.
- Tidak dobel grid, tidak duplikasi seksi/elemen.
- Ritme seksi divariasikan. Pola eyebrow + heading tengah + kartu identik berulang = monoton template.
- Kolom tengah sempit di layar lebar yang menyisakan sisi kosong raksasa = lebarkan komposisi atau beri penyeimbang visual.
- Ikon satu gaya. Campur emoji + glyph teks = belum selesai.
- Kontras teks sekunder wajib terbaca. Abu kecil di hitam pekat yang samar = naikkan.
- Highlight/feedback interaksi ikut tema, jangan biru bawaan browser yang nabrak.

## Daftar dan tabel

- Daftar panjang: tampil awal ringkas (aktivitas user maks 10, admin maks 10), tombol "Muat lebih banyak" +10, "Ciutkan", scroll internal max-height, ringkasan "N item · total X · menampilkan Y terakhir".
- Sel tabel jangan menumpuk: satu informasi utama per sel. Harga satu mata uang default, mata uang lain tooltip/toggle. Badge cukup satu per baris. Informasi berulang naik ke header seksi.
- Dua search box / tiga baris filter sebelum konten = pangkas jadi satu search + satu baris filter.
- Di mobile tabel berubah jadi kartu per item. Tabel desktop yang digepengkan ke 390px = gagal.

## Mobile (wajib, bukan opsional)

- Verifikasi render **390x844** sebelum klaim beres. Render via Playwright di AWS Hermes bila browser lokal viewport-nya fixed: chromium headless shell di `/home/admin/.cache/ms-playwright/`, viewport 390x844, is_mobile, screenshot atas/tengah/bawah + halaman kunci (katalog/dashboard/checkout).
- Cek angka: `scrollWidth` harus sama dengan `innerWidth` (390). Lebih besar = overflow, cari elemen penyebabnya.
- Header mobile: logo + satu CTA + hamburger. Toggle tema/mata uang/bahasa masuk panel menu.
- Banner/pill teks panjang dipendekkan khusus mobile. Wrap tiga baris yang makan 1/8 layar = gagal.
- Halaman mobile jangan belasan ribu px karena semua kartu desktop di-stack apa adanya. Ringkas isi seksi di mobile, jarak antar seksi dipadatkan.
- Blok kode: scroll horizontal yang jelas atau font lebih kecil. Baris kepotong tanpa indikator = gagal.
- Tap target minimal sekitar 44px: ikon copy, chip, pill, link footer.
- Rasa di HP fisik user adalah vonis akhir. Emulasi lulus tidak menggantikan. Sampaikan hasil emulasi apa adanya, minta cek rasa bila interaksinya sensitif (scroll, swipe, animasi).

## Desktop

- Cek lebar penuh: sisi kosong, header overload, CTA berulang, tabel scan-ability.
- Semua halaman dicek, bukan hanya yang baru diubah. Panel admin dan dashboard termasuk.
- Sesudah menambah animasi/efek, scroll semua seksi: pastikan tidak ada seksi lama hilang/tertutup.

## Review website orang lain

- Urut temuan dari paling berantakan, pisahkan desktop vs mobile.
- Yang sudah bagus disebut juga, biar tidak diubah orangnya.
- Mobile wajib bukti render 390px, bukan tebakan dari desktop. Kalau belum bisa render, tandai eksplisit sebagai risiko belum terverifikasi.
- Tulis koreksi sebagai koreksi user bila diminta; jangan menyebut perbandingan dengan web user kecuali user bilang boleh.
- Deliverable review: file .md rapi, prioritas perbaikan di akhir.

## Klaim selesai

- Klaim UI live wajib bukti: screenshot render sesudah deploy atau sesi login asli. Kode ter-serve bukan bukti tampilan benar.
- Sebut jujur yang belum terverifikasi: rasa HP fisik, sesi login asli, halaman yang belum dicek.
- Salah baca/salah akun: akui satu kalimat, perbaiki literal cepat.
