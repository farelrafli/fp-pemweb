// utils/shuffle.ts
export function shuffle<T>(array: T[]): T[] {
    const shuffledArray = [...array];
    let currentIndex = shuffledArray.length;
    let randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [shuffledArray[currentIndex], shuffledArray[randomIndex]] = [
            shuffledArray[randomIndex], shuffledArray[currentIndex]
        ];
    }
    return shuffledArray;
}