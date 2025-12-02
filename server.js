const express = require('express');
const cors = require('cors'); // Untuk mengizinkan koneksi dari frontend (localhost:3000)
const bodyParser = require('body-parser');

const gameRoutes = require('./routes/game'); // Import rute yang baru kita buat

const app = express();
const PORT = 4000; // Sesuai dengan yang dipanggil oleh frontend Anda (http://localhost:4000)

// Middleware
app.use(cors()); // HARUS ADA agar frontend Next.js Anda bisa mengakses API ini
app.use(bodyParser.json()); // Untuk parse body request JSON

// Rute Utama
app.get('/', (req, res) => {
    res.send('Server Backend WordIT berjalan!');
});

// Gunakan Rute Game
// Semua rute di 'routes/game.js' akan diawali dengan '/api/game'
app.use('/api/game', gameRoutes);

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server backend berjalan di http://localhost:${PORT}`);
    console.log(`Endpoint POST Game: http://localhost:${PORT}/api/game/pair-no-pair`);
});