# MovieSort Date
### Analisis Perbandingan Kinerja Selection Sort dan Quick Sort dalam Pengurutan Tanggal Rilis Film

MovieSort Date merupakan aplikasi web untuk mengurutkan data film berdasarkan tanggal rilis (*release date*). Proyek ini dibuat sebagai tugas akhir mata kuliah Analisis Kompleksitas Algoritma untuk mempelajari dan membandingkan kinerja dua algoritma pengurutan, yaitu **Selection Sort** dan **Quick Sort**.

Pengujian dilakukan menggunakan data film dari The Movies Dataset. Perbandingan dilakukan berdasarkan jumlah perbandingan, jumlah pertukaran, dan waktu eksekusi pada beberapa ukuran data serta skenario pengujian.

---

## 1. Identitas Kelompok

| Informasi | Keterangan |
|---|---|
| Nama Proyek | MovieSort Date |
| Kelas | SE-49-02 |
| Mata Kuliah | Analisis Kompleksitas Algoritma |
| Anggota 1 | Ahmad Irfan Ma'ruf M. |
| NIM | 103022500025 |
| Anggota 2 | Fadhil Azhar S. |
| NIM | 103022500015 |

## 2. Studi Kasus

Pengurutan tanggal rilis film diperlukan untuk membantu pengguna melihat daftar film berdasarkan waktu perilisannya, baik dari film yang paling lama hingga paling baru maupun sebaliknya.

Pada proyek ini, data film diurutkan menggunakan atribut `release_date`. Dua algoritma diterapkan untuk menyelesaikan permasalahan yang sama, kemudian hasilnya dibandingkan berdasarkan kompleksitas dan pengukuran waktu eksekusi.

Proyek ini menggunakan dua pendekatan algoritma:

- **Selection Sort (iteratif):** memilih film dengan tanggal rilis paling awal atau paling akhir dari bagian data yang belum terurut, kemudian menempatkannya pada posisi yang sesuai.
- **Quick Sort (rekursif):** memilih sebuah pivot, membagi data melalui proses partition, kemudian mengurutkan bagian kiri dan kanan pivot.

Kedua algoritma diimplementasikan secara manual menggunakan JavaScript. Fungsi pengurutan bawaan seperti `Array.sort()` tidak digunakan dalam implementasi Selection Sort maupun Quick Sort.

## 3. Dataset

Dataset yang digunakan adalah **The Movies Dataset** dari Kaggle.

- Sumber: [The Movies Dataset — Kaggle](https://www.kaggle.com/datasets/rounakbanik/the-movies-dataset)
- Jumlah data awal: 45.466 film.
- Data valid: 45.376 film.
- Data tidak valid: 90 film.
- Atribut pengurutan: `release_date`.

Data yang tidak memiliki tanggal rilis atau memiliki format tanggal yang tidak valid tidak disertakan dalam proses pengujian.

Pengujian menggunakan sampel dari dataset yang telah divalidasi. Pengambilan sampel dilakukan tanpa pengembalian untuk setiap ukuran data.

## 4. Algoritma yang Digunakan

### 4.1 Selection Sort

Selection Sort merupakan algoritma pengurutan iteratif yang bekerja dengan mencari elemen terkecil pada bagian data yang belum terurut, kemudian menukarnya dengan elemen pada posisi saat ini.

Dalam proyek ini, Selection Sort membandingkan tanggal rilis film menggunakan `compareMoviesByReleaseDate()`.

**Tahapan proses:**

1. Menentukan posisi awal elemen yang akan diisi.
2. Mencari tanggal rilis terkecil dari bagian data yang belum terurut.
3. Menyimpan indeks elemen tersebut.
4. Menukar elemen terpilih dengan elemen pada posisi saat ini.
5. Mengulangi proses sampai seluruh data terurut.

Kompleksitas waktu:

| Kasus | Kompleksitas |
|---|---|
| Best Case | Θ(n²) |
| Average Case | Θ(n²) |
| Worst Case | Θ(n²) |

Jumlah perbandingan Selection Sort tetap sama untuk seluruh skenario:

\[
C(n)=\frac{n(n-1)}{2}
\]

### 4.2 Quick Sort

Quick Sort merupakan algoritma pengurutan yang menggunakan pendekatan *Divide and Conquer*. Algoritma ini memilih sebuah elemen sebagai pivot, kemudian membagi data menjadi bagian yang lebih kecil dan lebih besar berdasarkan pivot tersebut.

Implementasi proyek ini menggunakan **Lomuto Partition**. Pada pengujian Benchmark, strategi pivot yang digunakan adalah elemen terakhir (`last`).

**Tahapan proses:**

1. Memilih pivot dari bagian data yang sedang diproses.
2. Memindahkan pivot ke posisi akhir bagian data.
3. Membandingkan elemen lain dengan pivot.
4. Memindahkan elemen yang memenuhi kondisi ke sisi kiri pivot.
5. Menempatkan pivot pada posisi akhirnya.
6. Mengulangi proses pengurutan pada subbagian yang terbentuk.

Implementasi menggunakan rekursi pada bagian yang lebih kecil dan perulangan untuk memproses bagian yang lebih besar. Pendekatan ini membantu membatasi kedalaman pemanggilan fungsi rekursif.

Kompleksitas waktu:

| Kasus | Kompleksitas |
|---|---|
| Best Case | Θ(n log n) |
| Average Case | Θ(n log n) |
| Worst Case | Θ(n²) |

### 4.3 Perbandingan Kompleksitas

| Algoritma | Best Case | Average Case | Worst Case |
|---|---|---|---|
| Selection Sort | Θ(n²) | Θ(n²) | Θ(n²) |
| Quick Sort | Θ(n log n) | Θ(n log n) | Θ(n²) |

Selection Sort memiliki kompleksitas kuadratik pada seluruh kasus karena jumlah perbandingannya tidak bergantung pada susunan awal data.

Quick Sort memiliki kompleksitas yang bergantung pada pembagian partisi. Partisi yang seimbang menghasilkan kompleksitas Θ(n log n), sedangkan partisi yang sangat tidak seimbang dapat menyebabkan kompleksitas Θ(n²).

**Catatan ruang:** kedua implementasi membuat salinan array menggunakan `[...movies]`, sehingga membutuhkan ruang tambahan O(n). Quick Sort juga menggunakan ruang untuk pemanggilan fungsi rekursif.

## 5. Metodologi Pengujian

Pengujian dilakukan untuk membandingkan performa Selection Sort dan Quick Sort pada beberapa ukuran data dan tiga skenario pengujian.

### 5.1 Ukuran Data

Ukuran data yang digunakan:

- 100
- 200
- 400
- 600
- 800
- 1.000
- 2.000
- 5.000
- 10.000

### 5.2 Skenario Pengujian

Pengujian dibagi menjadi tiga skenario:

- **Best Case:** susunan data yang dirancang untuk memberikan kondisi pengurutan terbaik bagi algoritma.
- **Average Case:** susunan data yang mewakili kondisi pengujian rata-rata.
- **Worst Case:** susunan data yang dirancang untuk memberikan kondisi pengurutan terburuk.

Karakteristik skenario Quick Sort dipengaruhi oleh susunan data dan posisi pivot. Untuk implementasi Benchmark, pivot yang digunakan adalah elemen terakhir.

### 5.3 Metrik Pengukuran

Setiap algoritma dievaluasi menggunakan tiga metrik:

1. **Waktu eksekusi (ms):** durasi proses pengurutan yang diukur menggunakan `performance.now()`.
2. **Jumlah perbandingan:** jumlah operasi perbandingan tanggal rilis.
3. **Jumlah pertukaran:** jumlah pertukaran posisi elemen yang benar-benar dilakukan.

Pengukuran waktu dilakukan satu kali untuk setiap algoritma dan skenario pada setiap ukuran data. Timer dimulai sebelum fungsi pengurutan dijalankan dan dihentikan setelah fungsi selesai.

Proses validasi hasil dilakukan setelah pengukuran waktu selesai, sehingga waktu validasi tidak termasuk dalam waktu eksekusi yang dicatat.

### 5.4 Validasi Hasil

Setelah proses pengurutan, hasil diperiksa untuk memastikan:

- Jumlah elemen sebelum dan sesudah pengurutan tetap sama.
- Setiap `recordKey` tetap tersedia dan tidak mengalami duplikasi.
- Tanggal rilis tersusun secara ascending sesuai skenario benchmark.

## 6. Hasil Pengujian

Hasil pengujian ditampilkan dalam bentuk grafik dan tabel yang membandingkan waktu eksekusi, jumlah perbandingan, dan jumlah pertukaran kedua algoritma.

### 6.1 Grafik Running Time

Grafik berikut digunakan untuk melihat perubahan waktu eksekusi berdasarkan ukuran data.

![Grafik Running Time](screenshots/benchmark-chart.png)

*Ganti gambar di atas dengan hasil grafik benchmark yang sebenarnya.*

### 6.2 Tabel Hasil Benchmark

| Ukuran Data | Algoritma | Waktu Aktual (ms) | Perbandingan | Pertukaran |
|---:|---|---:|---:|---:|
| 100 | Selection Sort | - | - | - |
| 100 | Quick Sort | - | - | - |
| 200 | Selection Sort | - | - | - |
| 200 | Quick Sort | - | - | - |

*Lengkapi tabel menggunakan hasil pengujian terbaru dari aplikasi. Tabel di atas hanya contoh format, bukan hasil pengukuran.*

## 7. Analisis Hasil Pengujian

### 7.1 Selection Sort

Selection Sort memiliki jumlah perbandingan yang konsisten pada setiap skenario. Hal ini terjadi karena algoritma tetap memeriksa seluruh elemen yang belum terurut, baik pada data yang sudah terurut, acak, maupun terurut terbalik.

Jumlah perbandingannya mengikuti:

\[
C(n)=\frac{n(n-1)}{2}
\]

Oleh karena itu, pertumbuhan waktu Selection Sort tetap berada pada orde Θ(n²).

### 7.2 Quick Sort

Quick Sort memiliki performa yang bergantung pada pembagian partisi berdasarkan pivot. Ketika pivot membagi data menjadi dua bagian yang relatif seimbang, proses pengurutan menjadi lebih efisien.

Sebaliknya, jika pivot menghasilkan partisi yang sangat tidak seimbang, jumlah perbandingan dan kedalaman proses pengurutan dapat meningkat hingga mencapai orde Θ(n²).

### 7.3 Perbedaan Worst Case Selection Sort dan Quick Sort

Selection Sort dan Quick Sort sama-sama memiliki kompleksitas Θ(n²) pada worst case. Namun, penyebab dan proses yang menghasilkan kompleksitas tersebut berbeda.

**Selection Sort:**

- Jumlah perbandingan selalu mengikuti rumus n(n−1)/2.
- Tidak bergantung pada posisi elemen terkecil atau terbesar dalam data.
- Pada best, average, dan worst case, jumlah perbandingannya tetap sama.
- Jumlah pertukaran paling banyak sebanyak n−1 pada implementasi ini.

**Quick Sort:**

- Worst case terjadi ketika pivot terus membentuk partisi yang sangat tidak seimbang.
- Ukuran submasalah berkurang satu elemen pada setiap tahap.
- Jumlah perbandingan worst case mengikuti (n−1)+(n−2)+...+1.
- Proses partition dan pemanggilan fungsi tetap dilakukan berulang kali.

Dengan demikian, meskipun notasi kompleksitas keduanya sama-sama Θ(n²), bukan berarti waktu aktual dan jumlah operasi keseluruhannya pasti sama. Perbedaan konstanta operasi, pertukaran, pemilihan pivot, dan overhead rekursi dapat memengaruhi hasil pengukuran.

### 7.4 Perbandingan Teoretis dan Empiris

Hasil teoretis menjelaskan pola pertumbuhan jumlah operasi ketika ukuran data meningkat. Sementara itu, hasil empiris menunjukkan waktu yang benar-benar dibutuhkan ketika program dijalankan.

Quick Sort secara teoretis lebih efisien pada best dan average case karena memiliki kompleksitas Θ(n log n). Selection Sort memiliki kompleksitas Θ(n²) pada seluruh kasus.

Namun, hasil pengukuran aktual juga dipengaruhi oleh karakteristik data, strategi pivot, proses pertukaran, penyalinan array, dan lingkungan eksekusi.

Karena itu, kesimpulan perbandingan harus mempertimbangkan grafik, jumlah perbandingan, dan jumlah pertukaran, bukan hanya waktu eksekusi.

## 8. Cara Menjalankan Aplikasi

### 8.1 Persyaratan

- Node.js versi yang sesuai dengan konfigurasi proyek.
- npm.
- Browser modern yang mendukung JavaScript dan Web Worker.

### 8.2 Instalasi

Clone repository:

```bash
git clone <URL_REPOSITORY>
```

Masuk ke folder proyek:

```bash
cd <NAMA_FOLDER_PROYEK>
```

Instal dependensi:

```bash
npm install
```

### 8.3 Menjalankan Mode Development

```bash
npm run dev
```

Buka alamat lokal yang ditampilkan oleh terminal, biasanya:

```text
http://localhost:3000
```

### 8.4 Build Aplikasi

```bash
npm run build
```

Jika ingin menjalankan hasil build:

```bash
npm start
```

*Pastikan nama script di atas sesuai dengan bagian `scripts` pada `package.json` proyek.*

## 9. Dokumentasi Aplikasi

Screenshot berikut digunakan untuk menunjukkan fitur utama MovieSort Date.

### 9.1 Halaman Katalog Film

![Halaman Katalog](screenshots/catalog.png)

Halaman katalog menampilkan daftar film dan menyediakan kontrol untuk memilih jumlah data, algoritma, strategi pivot, serta urutan pengurutan.

### 9.2 Hasil Pengurutan

![Hasil Pengurutan](screenshots/sorting-result.png)

Bagian ini menampilkan hasil pengurutan beserta jumlah perbandingan, pertukaran, dan waktu eksekusi.

### 9.3 Halaman Benchmark

![Halaman Benchmark](screenshots/benchmark.png)

Halaman Benchmark digunakan untuk membandingkan performa Selection Sort dan Quick Sort berdasarkan ukuran data dan skenario pengujian.

## 10. Kesimpulan

MovieSort Date membandingkan dua algoritma pengurutan, yaitu Selection Sort dan Quick Sort, menggunakan data tanggal rilis film.

Selection Sort memiliki kompleksitas Θ(n²) pada seluruh kasus karena jumlah perbandingannya tetap. Quick Sort memiliki kompleksitas Θ(n log n) pada best dan average case, tetapi dapat mencapai Θ(n²) pada worst case ketika pembagian partisi tidak seimbang.

Secara teoretis, Quick Sort lebih sesuai untuk pengurutan data berukuran besar ketika pembagian partisi berlangsung cukup seimbang. Selection Sort lebih sederhana dari sisi mekanisme, tetapi kurang efisien untuk dataset berskala besar.

Hasil pengujian aktual digunakan untuk melihat bagaimana perbedaan kompleksitas tersebut tercermin pada waktu eksekusi, jumlah perbandingan, dan jumlah pertukaran.

## 11. Referensi

1. Kaggle. *The Movies Dataset*. https://www.kaggle.com/datasets/rounakbanik/the-movies-dataset
2. Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. *Introduction to Algorithms*. MIT Press.
3. Dokumentasi MDN Web Docs. *Performance.now()*. https://developer.mozilla.org/en-US/docs/Web/API/Performance/now
4. Dokumentasi MDN Web Docs. *Web Workers API*. https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API