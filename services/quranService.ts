
export async function fetchSurahAyahs(surahNumber: number) {
  try {
    const response = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}`);
    const data = await response.json();
    if (data.code === 200) {
      return data.data;
    }
    throw new Error('Failed to fetch surah');
  } catch (error) {
    console.error('Error fetching Quran data:', error);
    return null;
  }
}
