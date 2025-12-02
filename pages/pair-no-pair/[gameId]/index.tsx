// pages/pair-no-pair/[gameId]/index.tsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
// Asumsi: path ke shuffle.ts adalah ini, sesuaikan jika berbeda
import { shuffle } from '../../../utils/shuffle'; 

// Interfaces
interface PairItem { id: number; itemA: string; itemB: string; }
interface Card { 
    id: string; 
    pairId: number; 
    content: string; 
}

// Logika Game (initializeGame, processNextTurn, handleDecision) sama seperti yang sudah diberikan sebelumnya, 
// namun di sini saya fokuskan pada bagian API call GET dan POST Play Count.

const initializeGame = (pairsFromApi: PairItem[], setStackA: (s: Card[]) => void, setStackB: (s: Card[]) => void) => {
    let allCards: Card[] = [];
    pairsFromApi.forEach((p) => {
        allCards.push({ id: `A-${p.id}-${p.itemA}`, pairId: p.id, content: p.itemA });
        allCards.push({ id: `B-${p.id}-${p.itemB}`, pairId: p.id, content: p.itemB });
    });
    const shuffledCards = shuffle(allCards);
    const mid = shuffledCards.length / 2;
    setStackA(shuffledCards.slice(0, mid));
    setStackB(shuffledCards.slice(mid));
};

const GamePairNoPair = () => {
    const router = useRouter();
    const { gameId } = router.query; 

    // State dan Current Cards (Disederhanakan untuk fokus API)
    const [stackA, setStackA] = useState<Card[]>([]);
    const [stackB, setStackB] = useState<Card[]>([]);
    const [score, setScore] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isGameOver, setIsGameOver] = useState(false);
    
    const currentCardA = stackA.length > 0 ? stackA[0] : undefined;
    const currentCardB = stackB.length > 0 ? stackB[0] : undefined;
    
    // [PROSES NEXT TURN & HANDLE DECISION ADA DI KODE UTUH SEBELUMNYA]

    // LOGIKA EXIT BUTTON (WAJIB)
    const postPlayCount = async () => {
        if (typeof gameId !== 'string') return;
        try {
            // Ganti URL ini dengan endpoint POST Play Count BE Anda
            await axios.post(`http://localhost:4000/api/game/${gameId}/play-count`); 
        } catch (error) {
            console.error("Gagal mencatat play count:", error);
        }
    };

    const handleExitGame = () => {
        postPlayCount();
        router.push('/');
    };
    
    // useEffect untuk Mengambil Konten Game (GET)
    useEffect(() => {
        if (typeof gameId === 'string') {
            const fetchGameContent = async () => {
                try {
                    // Ganti URL ini dengan endpoint GET Content BE Anda
                    const response = await axios.get(`http://localhost:4000/api/game/pair-no-pair/${gameId}`); 
                    
                    const pairsData: PairItem[] = response.data.content.pairs;
                    
                    initializeGame(pairsData, setStackA, setStackB);
                    
                } catch (error) {
                    console.error("Gagal mengambil konten game:", error);
                    alert("Game tidak ditemukan atau gagal dimuat. Cek koneksi BE.");
                    // Opsional: Redirect ke home jika game tidak ditemukan
                    // router.push('/');
                } finally {
                    setIsLoading(false);
                }
            };

            fetchGameContent();
        }
    }, [gameId]); 

    if (isLoading) {
        return <div className="text-center p-10 text-xl">Memuat Konten Game...</div>;
    }
    
    return (
        <div className="container mx-auto p-8">
            <h1 className="text-3xl font-bold mb-4">Pair or no Pair</h1>
            {/* ... Sisa Tampilan (Skor, Kartu, Tombol Keputusan) */}
            <button onClick={handleExitGame} className="bg-red-500 hover:bg-red-600 text-white p-2 rounded">
                Keluar Game
            </button>
        </div>
    );
};

export default GamePairNoPair;