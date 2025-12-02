// frontend/pages/pair-no-pair/[gameId].tsx (Revisi)

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import Layout from '../../components/Layout'; 
import PairNoPairGame from '../../components/PairNoPairGame'; // <--- IMPORT KOMPONEN BARU

// ... Interface tetap sama ...
interface PairItem { 
    itemA: string; 
    itemB: string;
    imageA?: string;
    imageB?: string;
}

interface GameData {
    gameId: string;
    title: string;
    description?: string;
    content: {
        pairs: PairItem[];
    };
    createdAt: string;
}
// ...


const GameDetail: React.FC = () => {
    const router = useRouter();
    const { gameId } = router.query; 
    const [gameData, setGameData] = useState<GameData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [isGameStarted, setIsGameStarted] = useState(false); // State baru untuk mulai game

    useEffect(() => {
        if (!gameId) return; 

        // Logika fetchGameData tetap sama...
        const fetchGameData = async () => {
            try {
                const response = await axios.get(`http://localhost:4000/api/game/${gameId}`);
                
                if (response.data.success) {
                    setGameData(response.data.data);
                } else {
                    setError('Gagal memuat data game.');
                }
            } catch (err) {
                console.error("Fetch Error:", err);
                setError('Game tidak ditemukan atau server backend bermasalah.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchGameData();
    }, [gameId]); 

    // --- Loading dan Error State ---
    if (isLoading) { /* ... Loading state tetap sama ... */ }
    if (error || !gameData) { /* ... Error state tetap sama ... */ }
    
    // Pastikan data ada sebelum dirender
    if (!gameData) return null;


    // --- Tampilan Game (Menggunakan State isGameStarted) ---
    return (
        <Layout title={`Game: ${gameData.title}`}>
            <div className="container mx-auto p-8 bg-white min-h-screen rounded-lg shadow-xl mt-6 max-w-4xl border-t-4 border-sky-500">
                
                <h1 className="text-3xl font-extrabold text-gray-800 mb-2">{gameData.title}</h1>
                <p className="text-sm text-gray-500 mb-6 border-b pb-4">
                    ID Game: <span className="font-mono text-sky-600">{gameData.gameId}</span> | Pasangan Total: {gameData.content.pairs.length}
                </p>

                {/* --- Konten Utama --- */}

                {!isGameStarted ? (
                    // Tampilan Preview Awal
                    <>
                        <h2 className="text-2xl font-bold text-gray-700 mt-6 mb-4 border-b-2 pb-1 border-gray-100">
                            Pratinjau Pasangan
                        </h2>
                        
                        <div className="space-y-3">
                            {gameData.content.pairs.map((pair, index) => (
                                <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg border border-gray-200 shadow-sm">
                                    <span className="font-bold text-lg text-sky-700 w-8 flex-shrink-0">{index + 1}.</span>
                                    <span className="flex-1 font-semibold text-gray-800 mr-4">{pair.itemA}</span>
                                    <span className="text-gray-400 font-extrabold text-xl">↔</span>
                                    <span className="flex-1 font-semibold text-gray-800 ml-4 text-right">{pair.itemB}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 flex justify-center">
                            <button 
                                onClick={() => setIsGameStarted(true)} // <--- INI YG BARU
                                className="bg-sky-500 text-white font-bold py-3 px-8 rounded-lg text-xl shadow-lg hover:bg-sky-600 transition transform hover:scale-[1.01]"
                            >
                                Mulai Permainan
                            </button>
                        </div>
                    </>
                ) : (
                    // Tampilan Permainan Aktif
                    <PairNoPairGame 
                        pairs={gameData.content.pairs} 
                        gameTitle={gameData.title}
                    />
                )}
            </div>
        </Layout>
    );
};

export default GameDetail;