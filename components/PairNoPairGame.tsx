// frontend/components/PairNoPairGame.tsx

import React, { useState, useEffect, useCallback } from 'react';

interface PairItem { 
    itemA: string; 
    itemB: string;
    imageA?: string;
    imageB?: string;
}

interface GameProps {
    pairs: PairItem[];
    gameTitle: string;
}

// Interface untuk ubin yang ditampilkan
interface Tile {
    id: number; // ID unik untuk setiap ubin
    text: string;
    pairId: number; // ID pasangan induk
    image: string | undefined;
    isMatched: boolean;
    isFlipped: boolean;
}

const shuffleArray = (array: any[]) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
};

const PairNoPairGame: React.FC<GameProps> = ({ pairs, gameTitle }) => {
    const [tiles, setTiles] = useState<Tile[]>([]);
    const [flippedTiles, setFlippedTiles] = useState<Tile[]>([]);
    const [matchesFound, setMatchesFound] = useState(0);
    const [isChecking, setIsChecking] = useState(false);

    // 1. Setup Permainan (Dijalankan sekali)
    useEffect(() => {
        const gameTiles: Tile[] = [];
        pairs.forEach((pair, index) => {
            const pairId = index + 1;
            
            // Item A
            gameTiles.push({
                id: Date.now() + Math.random(),
                text: pair.itemA,
                pairId: pairId,
                image: pair.imageA,
                isMatched: false,
                isFlipped: false,
            });

            // Item B
            gameTiles.push({
                id: Date.now() + Math.random() + 100, // ID harus unik
                text: pair.itemB,
                pairId: pairId,
                image: pair.imageB,
                isMatched: false,
                isFlipped: false,
            });
        });

        // Acak ubin dan set state
        setTiles(shuffleArray(gameTiles));
    }, [pairs]);

    // 2. Cek Kemenangan
    useEffect(() => {
        if (matchesFound === pairs.length) {
            setTimeout(() => {
                alert(`🎉 SELAMAT! Anda telah mencocokkan semua ${pairs.length} pasangan di game "${gameTitle}"!`);
            }, 500);
        }
    }, [matchesFound, pairs.length, gameTitle]);


    // 3. Logika Klik Ubin
    const handleTileClick = useCallback((clickedTile: Tile) => {
        // Abaikan jika sudah dicocokkan, sudah terbuka, atau sedang diperiksa
        if (clickedTile.isFlipped || clickedTile.isMatched || isChecking) {
            return;
        }

        // Buka ubin
        const updatedTiles = tiles.map(t => 
            t.id === clickedTile.id ? { ...t, isFlipped: true } : t
        );
        setTiles(updatedTiles);
        const newFlipped = [...flippedTiles, clickedTile];
        setFlippedTiles(newFlipped);

        // Jika sudah ada 2 ubin terbuka
        if (newFlipped.length === 2) {
            setIsChecking(true);
            const [tile1, tile2] = newFlipped;

            // Cek Kecocokan (Apakah PairId sama?)
            if (tile1.pairId === tile2.pairId) {
                // Cocok!
                setMatchesFound(prev => prev + 1);
                
                const matchedTiles = updatedTiles.map(t => 
                    t.id === tile1.id || t.id === tile2.id ? { ...t, isMatched: true } : t
                );

                setTimeout(() => {
                    setTiles(matchedTiles.map(t => ({ ...t, isFlipped: false }))); // Sembunyikan lagi (tapi tetap matched)
                    setFlippedTiles([]);
                    setIsChecking(false);
                }, 800);

            } else {
                // Tidak Cocok!
                setTimeout(() => {
                    // Tutup kembali kedua ubin
                    setTiles(updatedTiles.map(t => 
                        t.id === tile1.id || t.id === tile2.id ? { ...t, isFlipped: false } : t
                    ));
                    setFlippedTiles([]);
                    setIsChecking(false);
                }, 1200);
            }
        }
    }, [tiles, flippedTiles, isChecking]);


    // 4. Tampilan Ubin (Gaya Wordwall/Card Flip)
    const renderTileContent = (tile: Tile) => (
        <div className="flex flex-col items-center justify-center h-full text-center p-2">
            {tile.image && (
                <img 
                    src={tile.image} 
                    alt={tile.text} 
                    className="w-16 h-16 object-cover rounded-lg mb-2 border-2 border-sky-400"
                />
            )}
            <span className="text-sm font-semibold text-gray-800">{tile.text}</span>
        </div>
    );
    
    return (
        <div className="mt-8">
            <h2 className="text-2xl font-bold text-sky-600 mb-6 text-center">
                Temukan Pasangan yang Cocok! ({matchesFound} / {pairs.length})
            </h2>

            {/* Grid Permainan */}
            <div className={`grid gap-4 mx-auto max-w-4xl`} style={{ gridTemplateColumns: `repeat(${Math.ceil(tiles.length / 2)}, 1fr)` }}>
                {tiles.map((tile) => (
                    <div 
                        key={tile.id} 
                        className={`
                            h-32 border-4 rounded-xl cursor-pointer transition-all duration-300 transform 
                            ${tile.isMatched 
                                ? 'bg-green-100 border-green-500 shadow-xl opacity-70 scale-95' 
                                : tile.isFlipped 
                                    ? 'bg-white border-sky-500 shadow-lg scale-100' 
                                    : 'bg-sky-500 border-sky-600 shadow-md hover:bg-sky-600 hover:scale-[1.03]'
                            }
                        `}
                        onClick={() => handleTileClick(tile)}
                    >
                        {/* Tampilkan konten jika sudah dicocokkan atau sedang terbuka */}
                        {(tile.isMatched || tile.isFlipped) && !tile.isMatched
                            ? renderTileContent(tile)
                            : tile.isMatched
                            ? <div className="flex items-center justify-center h-full text-green-700 font-extrabold text-2xl">✔</div>
                            : <div className="flex items-center justify-center h-full text-white font-bold text-3xl">?</div>
                        }
                    </div>
                ))}
            </div>

            <div className="mt-10 text-center text-gray-600">
                <p>Klik dua ubin untuk melihat apakah mereka cocok.</p>
            </div>
        </div>
    );
};

export default PairNoPairGame;