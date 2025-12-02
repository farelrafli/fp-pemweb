// Struktur data untuk game Pair or no Pair yang akan disimpan
const GameData = []; 

class Game {
    static save(data) {
        const newGame = {
            gameId: Math.random().toString(36).substring(2, 9), // ID acak untuk URL
            type: 'pair-no-pair',
            ...data,
            createdAt: new Date().toISOString()
        };
        GameData.push(newGame);
        console.log("Game baru berhasil disimpan:", newGame.gameId);
        // console.log("Total game saat ini:", GameData.length);
        return newGame;
    }

    static findById(id) {
        return GameData.find(game => game.gameId === id);
    }
}

module.exports = Game;