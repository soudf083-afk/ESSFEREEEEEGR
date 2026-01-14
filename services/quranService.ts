
export async function fetchSurahAyahs(surahNumber: number) {
  try {
    const response = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}`);
    if (!response.ok) {
        throw new Error(`API call failed with status: ${response.status}`);
    }
    const data = await response.json();
    if (data.code === 200) {
      return data.data;
    }
    throw new Error(data.data || 'Failed to fetch surah');
  } catch (error) {
    console.error('Error fetching Quran data:', error);
    return null;
  }
}

export async function fetchJuz(juzNumber: number) {
  try {
    const response = await fetch(`https://api.alquran.cloud/v1/juz/${juzNumber}/quran-uthmani`);
    if (!response.ok) {
        throw new Error(`API call failed with status: ${response.status}`);
    }
    const data = await response.json();
    if (data.code === 200) {
      return data.data;
    }
    throw new Error(data.data || 'Failed to fetch juz');
  } catch (error) {
    console.error('Error fetching Quran Juz data:', error);
    return null;
  }
}
