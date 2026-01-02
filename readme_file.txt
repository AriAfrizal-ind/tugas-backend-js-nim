===============================================
TUGAS BACKEND JAVASCRIPT - NODE.JS + EXPRESS
===============================================

Nama    : Ari Afrizal
NIM     : [Isi dengan NIM Anda]
Prodi   : Teknologi Pendidikan
Kampus  : Universitas Muhammadiyah Bone

===============================================
STRUKTUR FOLDER PROJECT
===============================================

tugas-backend-js-nim/
├── readme.txt          (File dokumentasi ini)
├── server.js           (File server Express)
├── package.json        (Dependencies project)
├── .gitignore          (File untuk ignore node_modules)
└── public/             (Folder untuk file static)
    ├── index.html      (Halaman utama)
    ├── style.css       (File styling)
    └── script.js       (File JavaScript client-side)

===============================================
CARA MENJALANKAN PROJECT
===============================================

1. INSTALASI DEPENDENCIES
   Buka terminal/command prompt di folder project, lalu jalankan:
   
   npm install

   Perintah ini akan menginstall semua dependencies yang ada di package.json
   (express dan dependencies lainnya)

2. MENJALANKAN SERVER
   Setelah instalasi selesai, jalankan:
   
   npm start
   
   ATAU
   
   node server.js

3. AKSES WEBSITE
   Buka browser dan akses:
   
   http://localhost:3000

===============================================
FITUR-FITUR YANG TERSEDIA
===============================================

1. HALAMAN PORTFOLIO
   - Tampilan responsive (mobile, tablet, desktop)
   - Dark/Light mode toggle
   - Sapaan pengunjung dinamis
   - Informasi tentang, keahlian, dan kontak

2. FORM CONTACT (FITUR BARU)
   - Form untuk mengirim pesan
   - Validasi input:
     * Nama minimal 3 karakter
     * Pesan minimal 10 karakter
   - Response dari server setelah form dikirim

3. ROUTING EXPRESS
   - GET /           → Menampilkan halaman index.html
   - POST /contact   → Menerima data form contact
   - GET /api/info   → Endpoint API (bonus)

===============================================
CARA UPLOAD KE GITHUB
===============================================

1. INISIALISASI GIT (jika belum)
   git init

2. TAMBAHKAN FILE .gitignore
   Pastikan file .gitignore sudah ada agar node_modules tidak ikut di-upload

3. ADD DAN COMMIT
   git add .
   git commit -m "Initial commit - Tugas Backend JS"

4. BUAT REPOSITORY DI GITHUB
   - Buka github.com
   - Klik "New Repository"
   - Nama repository: tugas-backend-js-nim
   - Jangan centang "Initialize with README"

5. PUSH KE GITHUB
   git remote add origin https://github.com/[username]/tugas-backend-js-nim.git
   git branch -M main
   git push -u origin main

   Ganti [username] dengan username GitHub Anda

===============================================
VALIDASI FORM
===============================================

Server melakukan validasi:
- Nama tidak boleh kosong
- Nama minimal 3 karakter
- Pesan tidak boleh kosong
- Pesan minimal 10 karakter

Jika validasi gagal, server akan mengirim response error 400.
Jika validasi berhasil, server akan mengirim pesan konfirmasi.

===============================================
CATATAN PENTING
===============================================

- Pastikan Node.js sudah terinstall di komputer Anda
- Folder node_modules TIDAK perlu di-upload ke GitHub
- File .gitignore akan memastikan node_modules tidak ter-commit
- Port default adalah 3000, pastikan port tidak digunakan aplikasi lain

===============================================
KONTAK
===============================================

Email   : ichalbone001@gmail.com
Phone   : +62 852-4345-2806
GitHub  : https://github.com/AriAfrizal-ind

===============================================