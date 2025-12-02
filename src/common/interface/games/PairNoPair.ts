// src/common/interface/games/PairNoPair.ts
export interface PairItem {
    id: number;
    // itemA dan itemB adalah isi dari kartu yang akan dipasangkan
    itemA: string; 
    itemB: string;
}

export interface PairNoPairContent {
    title: string;
    description: string;
    // Array of PairItem adalah konten utama game
    pairs: PairItem[]; 
}

// Interface yang mungkin digunakan oleh API Response
export interface PairNoPairGameData {
    id: string; // ID Game
    title: string;
    description: string;
    content: PairNoPairContent;
    creatorId: string; 
    // ... properti standar game lainnya
}