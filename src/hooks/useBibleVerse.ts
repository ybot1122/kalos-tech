import { useState, useEffect } from "react";

const bookMap: Record<string, string> = {
  "1 Corinthians": "1CO",
  "2 Corinthians": "2CO",
  Jeremiah: "JER",
  Revelation: "REV",
  Matthew: "MAT",
  Daniel: "DAN",
  Proverbs: "PRO",
  Psalm: "PSA",
  Luke: "LUK",
  Galatians: "GAL",
  Titus: "TIT",
  Romans: "ROM",
  "2 Thessalonians": "2TH",
  James: "JAS",
  John: "JHN",
};

const translations: Array<{ id: string; name: string }> = [
  { id: "06125adad2d5898a-01", name: "NIV" },
  { id: "59cdb8a09ad5a8aa-01", name: "ESV" },
  { id: "de4e12af7f28f599-01", name: "KJV" },
  { id: "7142879509583d59-01", name: "NLT" },
];

function getPassageId(
  book: string,
  chapter: number,
  startVerse: number,
  endVerse: number,
) {
  const abbr = bookMap[book];
  if (!abbr) return "";
  const versePart =
    startVerse === endVerse ? `${startVerse}` : `${startVerse}-${endVerse}`;
  return `${abbr}.${chapter}.${versePart}`;
}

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
      const passageId = getPassageId(book, chapter, startVerse, endVerse);
      if (!passageId) {
        setVerseText("Unsupported reference");
        setLoading(false);
        return;
      }
      try {
        const response = await fetch(
          `https://api.scripture.api.bible/v1/bibles/${selectedTranslation}/passages/${passageId}?content-type=text`,
        );
        const data = await response.json();
        setVerseText(data.data?.content || "Verse not found");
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

export { translations };
