// pages/pair-no-pair/create.tsx

import React, { useState, useCallback } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout'; // PASTIKAN PATH INI BENAR

// Interfaces
interface PairItem { 
    id: number;
    itemA: string; 
    itemB: string;
    imageA?: string;
    imageB?: string;
}

// =========================================================================
// Logika Modal Gambar (Simulasi)
// =========================================================================

interface ImageModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelectImage: (url: string) => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ isOpen, onClose, onSelectImage }) => {
    if (!isOpen) return null;

    // Data simulasi gambar yang dicari (dapat diganti dengan hasil API nyata)
    const dummyImages = [
        { id: 1, src: "https://via.placeholder.com/150/007bff/ffffff?text=AYAM", alt: "Ayam" },
        { id: 2, src: "https://via.placeholder.com/150/28a745/ffffff?text=BEBEK", alt: "Bebek" },
        { id: 3, src: "https://via.placeholder.com/150/dc3545/ffffff?text=BURUNG", alt: "Burung" },
        { id: 4, src: "https://via.placeholder.com/150/ffc107/333333?text=GAJAH", alt: "Gajah" },
        { id: 5, src: "https://via.placeholder.com/150/17a2b8/ffffff?text=KUCING", alt: "Kucing" },
    ];

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4 transition-opacity duration-300">
            <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto transform scale-100 transition-transform duration-300">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">🖼️ Pilih Gambar</h2>
                
                {/* Search Bar (Simulasi) */}
                <div className="flex mb-6">
                    <input type="text" placeholder="Cari gambar, contoh: ayam" className="flex-1 border border-gray-300 p-3 rounded-l-lg focus:ring-indigo-500 focus:border-indigo-500"/>
                    <button className="bg-indigo-600 text-white px-5 rounded-r-lg hover:bg-indigo-700 transition">Cari</button>
                </div>

                {/* Grid Hasil Gambar */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                    {dummyImages.map(img => (
                        <div 
                            key={img.id} 
                            className="border border-gray-200 p-2 rounded-lg cursor-pointer hover:border-indigo-500 hover:shadow-lg transition duration-150"
                            onClick={() => onSelectImage(img.src)} 
                        >
                            <img src={img.src} alt={img.alt} className="w-full h-24 object-cover rounded-md"/>
                            <p className="text-xs text-center mt-2 text-gray-600 truncate">{img.alt}</p>
                        </div>
                    ))}
                    <p className="text-center text-sm text-red-500 col-span-full mt-4">
                        *Ini adalah simulasi. Klik gambar untuk memilih.
                    </p>
                </div>

                <div className="mt-6 flex justify-end">
                    <button onClick={onClose} className="bg-gray-200 p-3 rounded-lg text-gray-700 hover:bg-gray-300 transition font-medium">
                        Batal / Tutup
                    </button>
                </div>
            </div>
        </div>
    );
};

// =========================================================================
// Komponen Utama CreatePairNoPair
// =========================================================================

const CreatePairNoPair = () => {
    const router = useRouter();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [pairs, setPairs] = useState<PairItem[]>([{ id: Date.now(), itemA: '', itemB: '' }]);
    const [isLoading, setIsLoading] = useState(false);

    // State untuk Modal Gambar
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentPairId, setCurrentPairId] = useState<number | null>(null);
    const [currentImageField, setCurrentImageField] = useState<'imageA' | 'imageB' | null>(null);

    // --- UTILITY FUNCTIONS ---

    const addPair = useCallback(() => {
        setPairs(currentPairs => [...currentPairs, { id: Date.now(), itemA: '', itemB: '' }]);
    }, []);
    
    const removePair = useCallback((id: number) => {
        setPairs(currentPairs => currentPairs.filter(pair => pair.id !== id));
    }, []);

    const duplicatePair = useCallback((pairToDuplicate: PairItem) => {
        const newPair: PairItem = { 
            ...pairToDuplicate, 
            id: Date.now() + Math.random() 
        };
        const index = pairs.findIndex(p => p.id === pairToDuplicate.id);
        const newPairs = [...pairs.slice(0, index + 1), newPair, ...pairs.slice(index + 1)];
        setPairs(newPairs);
    }, [pairs]);

    const updatePair = useCallback((id: number, field: 'itemA' | 'itemB', value: string) => {
        setPairs(currentPairs => currentPairs.map(pair => 
            pair.id === id ? { ...pair, [field]: value } : pair
        ));
    }, []);

    const handleSpeak = useCallback((text: string) => {
        if (text.trim() === '') return;
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            window.speechSynthesis.speak(utterance);
        } else {
            alert("Fitur Text-to-Speech tidak didukung di browser ini.");
        }
    }, []);
    
    // Logika Modal Gambar
    const handleImageClick = useCallback((id: number, field: 'imageA' | 'imageB') => {
        setCurrentPairId(id);
        setCurrentImageField(field);
        setIsModalOpen(true);
    }, []);

    const handleImageSelect = useCallback((url: string) => {
        if (currentPairId !== null && currentImageField) {
            setPairs(currentPairs => currentPairs.map(pair => 
                pair.id === currentPairId ? { ...pair, [currentImageField]: url } : pair
            ));
        }
        setIsModalOpen(false);
        setCurrentPairId(null);
        setCurrentImageField(null);
    }, [currentPairId, currentImageField]);


    // --- SUBMISSION LOGIC ---
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const validPairs = pairs.filter(p => p.itemA.trim() && p.itemB.trim());
        
        if (validPairs.length === 0) {
            alert("Masukkan setidaknya satu pasangan yang valid (Item A & Item B harus terisi)!");
            setIsLoading(false);
            return;
        }

        const gameDataToSend = {
            title,
            description,
            // Mode implisit 'different'
            content: { pairs: validPairs } 
        };

        try {
            // URL Backend eksplisit (ASUMSI PORT 4000)
            const response = await axios.post('http://localhost:4000/api/game/pair-no-pair', gameDataToSend);
            
            const gameId = response.data.data.gameId; 
            
            // Langsung mulai game
            router.push(`/pair-no-pair/${gameId}`); 

        } catch (error) {
            console.error("Gagal menyimpan game:", error);
            // Alert tegas agar user ingat masalah BE
            alert("🚨 GAGAL MENYIMPAN GAME. PASTIKAN SERVER BACKEND BERJALAN di http://localhost:4000!");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Layout title="Buat Pair or no Pair">
            <div className="container mx-auto p-8 bg-white min-h-screen rounded-xl shadow-2xl mt-8 max-w-5xl border border-gray-100">
                
                <ImageModal 
                    isOpen={isModalOpen} 
                    onClose={() => setIsModalOpen(false)} 
                    onSelectImage={handleImageSelect}
                />

                <h1 className="text-4xl font-extrabold text-indigo-700 mb-8 border-b-4 border-indigo-200 pb-3">
                    Buat Game Pair or no Pair
                </h1>
                <form onSubmit={handleSubmit} className="space-y-8">
                    
                    {/* Judul & Deskripsi */}
                    <div className="bg-gray-50 p-6 rounded-xl shadow-inner border border-gray-200 space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Judul Game</label>
                            <input 
                                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-lg transition duration-150" 
                                value={title} 
                                onChange={(e) => setTitle(e.target.value)} 
                                required 
                                placeholder="Contoh: Ibukota Negara Asia"
                            />
                        </div>
                    </div>

                    {/* Deskripsi Mode */}
                    <div className="bg-indigo-100 p-4 rounded-xl border border-indigo-300 shadow-sm">
                        <p className="text-sm font-medium text-indigo-800">
                            Mode Permainan: **Pasangan Berbeda**. Anda harus memasukkan Item A (Pertanyaan) dan Item B (Jawaban) yang berpasangan.
                        </p>
                    </div>


                    {/* Daftar Pasangan */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-semibold text-gray-800">Daftar Pasangan</h2>
                        
                        {pairs.map((pair, index) => (
                            <div key={pair.id} className="flex items-start space-x-3 p-4 border border-indigo-200 rounded-xl bg-white shadow-md transition hover:shadow-lg">
                                <span className="self-center font-bold text-xl text-indigo-600 w-6 flex-shrink-0">{index + 1}.</span>
                                
                                {/* Input Kolom A */}
                                <div className="flex-1 space-y-2">
                                    <input 
                                        className="w-full border p-2 rounded focus:ring-indigo-500 focus:border-indigo-500"
                                        placeholder="Item A (Pertanyaan/Kunci)" 
                                        value={pair.itemA} 
                                        onChange={(e) => updatePair(pair.id, 'itemA', e.target.value)}
                                        required
                                    />
                                    <div className="flex space-x-3 text-sm pt-1 items-center">
                                        <button type="button" className="text-gray-600 hover:text-indigo-700 transition flex items-center" onClick={() => handleSpeak(pair.itemA)} disabled={!pair.itemA.trim()}>
                                            🔊 Audio
                                        </button>
                                        <button type="button" className="text-gray-600 hover:text-indigo-700 transition flex items-center" onClick={() => handleImageClick(pair.id, 'imageA')}>
                                            🖼️ {pair.imageA ? 'Ganti Gambar' : 'Tambah Gambar'}
                                        </button>
                                        {pair.imageA && (
                                            <img src={pair.imageA} alt="Chosen" className="w-8 h-8 rounded-full border-2 border-green-500 shadow-sm object-cover"/>
                                        )}
                                    </div>
                                </div>
                                
                                {/* Input Kolom B */}
                                <div className="flex-1 space-y-2">
                                    <input 
                                        className="w-full border p-2 rounded focus:ring-indigo-500 focus:border-indigo-500"
                                        placeholder="Item B (Jawaban/Pasangan)" 
                                        value={pair.itemB} 
                                        onChange={(e) => updatePair(pair.id, 'itemB', e.target.value)}
                                        required
                                    />
                                    <div className="flex space-x-3 text-sm pt-1 items-center">
                                        <button type="button" className="text-gray-600 hover:text-indigo-700 transition flex items-center" onClick={() => handleSpeak(pair.itemB)} disabled={!pair.itemB.trim()}>
                                            🔊 Audio
                                        </button>
                                        <button type="button" className="text-gray-600 hover:text-indigo-700 transition flex items-center" onClick={() => handleImageClick(pair.id, 'imageB')}>
                                            🖼️ {pair.imageB ? 'Ganti Gambar' : 'Tambah Gambar'}
                                        </button>
                                        {pair.imageB && (
                                            <img src={pair.imageB} alt="Chosen" className="w-8 h-8 rounded-full border-2 border-green-500 shadow-sm object-cover"/>
                                        )}
                                    </div>
                                </div>

                                {/* Tombol Aksi Baris */}
                                <div className="flex flex-col space-y-2 mt-1 flex-shrink-0">
                                    <button 
                                        type="button" 
                                        onClick={() => duplicatePair(pair)} 
                                        className="text-gray-500 hover:text-blue-600 p-1.5 rounded-full bg-gray-100 hover:bg-blue-100 transition shadow-sm"
                                        title="Duplikat Baris"
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 1H4C2.9 1 2 1.9 2 3v14h2V3h12V1zm3 4H8C6.9 5 6 5.9 6 7v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
                                    </button>
                                    <button 
                                        type="button" 
                                        onClick={() => removePair(pair.id)} 
                                        className="text-gray-500 hover:text-red-600 p-1.5 rounded-full bg-gray-100 hover:bg-red-100 transition shadow-sm"
                                        title="Hapus Baris"
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zm2.46-7.12l1.41-1.41L12 12.59l2.12-2.12 1.41 1.41L13.41 14l2.12 2.12-1.41 1.41L12 15.41l-2.12 2.12-1.41-1.41L10.59 14l-2.13-2.12zM15.5 4l-1-1h-5l-1 1H5v2h14V4z"/></svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                        
                        <button type="button" onClick={addPair} className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition duration-150 flex items-center">
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg> 
                            Tambah Pasangan
                        </button>
                    </div>

                    <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-xl w-full text-xl shadow-lg transition duration-150 disabled:opacity-50" disabled={isLoading}>
                        {isLoading ? 'Menyimpan & Memulai...' : 'Simpan & Mainkan Game'}
                    </button>
                </form>
            </div>
        </Layout>
    );
};

export default CreatePairNoPair;