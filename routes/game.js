// Diasumsikan ini ada di file 'routes/game.js' atau bagian dari 'app.js'
const express = require('express');
const router = express.Router();
const Game = require('../models/Game'); // Asumsikan Anda menggunakan model Game di atas

/**
 * [POST] /api/game/pair-no-pair
 * Menerima data game baru dari frontend dan menyimpannya.
 */
router.post('/pair-no-pair', (req, res) => {
    // 1. Validasi Data
    const { title, content } = req.body;

    if (!title || !content || !content.pairs || content.pairs.length === 0) {
        return res.status(400).json({ 
            success: false, 
            message: 'Data tidak lengkap. Judul dan setidaknya satu pasangan wajib diisi.' 
        });
    }

    // 2. Bersihkan Data (Sanitasi sederhana)
    const validPairs = content.pairs.filter(p => p.itemA.trim() && p.itemB.trim());

    if (validPairs.length === 0) {
        return res.status(400).json({ 
            success: false, 
            message: 'Pasangan tidak valid. Item A dan B harus terisi.' 
        });
    }
    
    // 3. Simpan Data
    try {
        const savedGame = Game.save(req.body); 

        // 4. Kirim Respons Sukses
        return res.status(201).json({
            success: true,
            message: 'Game berhasil dibuat dan disimpan!',
            data: {
                gameId: savedGame.gameId,
                title: savedGame.title
            }
        });
    } catch (error) {
        console.error("Gagal menyimpan data game:", error);
        return res.status(500).json({ 
            success: false, 
            message: 'Terjadi kesalahan server saat menyimpan game.' 
        });
    }
});

// Anda mungkin perlu endpoint GET untuk mengambil data game berdasarkan ID
router.get('/:gameId', (req, res) => {
    const game = Game.findById(req.params.gameId);

    if (!game) {
        return res.status(404).json({ success: false, message: 'Game tidak ditemukan.' });
    }

    return res.json({ success: true, data: game });
});

module.exports = router;