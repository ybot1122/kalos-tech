import { useState, useEffect } from "react";

export function useBibleVerse(
  book: string,
  chapter: number,
  startVerse: number,
  endVerse: number,
  selectedTranslation: string,
): { verseText: string; loading: boolean } {
  const [verseText, setVerseText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    async function fetchVerse() {
      if (!book || !chapter || !startVerse || !endVerse) {
        setVerseText("");
        return;
      }
      setLoading(true);
      const abbr = book.toLowerCase().replace(/\s+/g, "");
      try {
        const response = await fetch(
          `https://cdn.jsdelivr.net/gh/wldeh/bible-api/bibles/${selectedTranslation}/books/${abbr}/chapters/${chapter}.json`,
        );
        const data = await response.json();

        // Extract verses in the specified range from the data array
        const versesInRange: string[] = [];
        if (data.data && Array.isArray(data.data)) {
          for (const verseData of data.data) {
            const verseNum = parseInt(verseData.verse, 10);
            if (verseNum >= startVerse && verseNum <= endVerse) {
              versesInRange.push(`${verseNum} ${verseData.text}`);
            }
          }
        }
        setVerseText(
          versesInRange.join(" ") ||
            "This verse range is not available in the selected translation.",
        );
      } catch (error) {
        console.error("Error fetching verse:", error);
        setVerseText("Error loading verse");
      } finally {
        setLoading(false);
      }
    }

    fetchVerse();
  }, [book, chapter, startVerse, endVerse, selectedTranslation]);

  return { verseText, loading };
}
