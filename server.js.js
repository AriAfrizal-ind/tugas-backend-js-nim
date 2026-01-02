const express = require('express');
const app = express();
const path = require('path');

// Middleware untuk parsing data dari form
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Middleware untuk serve static files dari folder public
app.use(express.static(path.join(__dirname, 'public')));

// Route GET / - Menampilkan halaman utama
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route POST /contact - Menerima data dari form
app.post('/contact', (req, res) => {
    // Ambil data dari body request
    const { name, message } = req.body;
    
    // Validasi: Cek apakah name dan message ada
    if (!name || !message) {
        return res.status(400).send('Error: Nama dan Pesan harus diisi!');
    }
    
    // Validasi: name minimal 3 karakter
    if (name.trim().length < 3) {
        return res.status(400).send('Error: Nama harus minimal 3 karakter!');
    }
    
    // Validasi: message minimal 10 karakter
    if (message.trim().length < 10) {
        return res.status(400).send('Error: Pesan harus minimal 10 karakter!');
    }
    
    // Jika validasi berhasil, kirim response sukses
    res.send(`Terima kasih ${name}, pesan Anda: "${message}" telah diterima.`);
    
    // Log ke console untuk debugging
    console.log('Data diterima:');
    console.log('- Nama:', name);
    console.log('- Pesan:', message);
});

// Route GET /api/info - API endpoint (bonus dari tugas sebelumnya)
app.get('/api/info', (req, res) => {
    res.json({
        pesan: "Hallo ini dari node.js",
        waktu: new Date().toISOString()
    });
});

// Jalankan server di port 3000
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Server berjalan di http://localhost:${PORT}`);
    console.log('📁 Struktur folder:');
    console.log('   - public/index.html');
    console.log('   - public/style.css');
    console.log('   - public/script.js');
    console.log('📮 Route tersedia:');
    console.log('   - GET  / (halaman utama)');
    console.log('   - POST /contact (terima form)');
    console.log('   - GET  /api/info (API endpoint)');
});