import { useMemo, useState } from "react";
import verses from "../data/verses.json";
import { useBibleVerse, translations } from "../hooks/useBibleVerse";

function parseReference(reference) {
  if (!reference) return { book: "", chapter: 0, startVerse: 0, endVerse: 0 };
  const parts = reference.split(" ");
  const chapterVerse = parts.pop();
  const book = parts.join(" ");
  const [chapterStr, verseStr] = chapterVerse.split(":");
  const chapter = parseInt(chapterStr, 10);
  const verses = verseStr.split("-");
  const startVerse = parseInt(verses[0], 10);
  const endVerse = verses[1] ? parseInt(verses[1], 10) : startVerse;
  return { book, chapter, startVerse, endVerse };
}

function VerseMemoryToolPage() {
  const dateOptions = useMemo(
    () =>
      Object.entries(verses).map(([dateKey, value]) => ({
        dateKey,
        label: value.label,
      })),
    [],
  );

  const [selectedDate, setSelectedDate] = useState(
    dateOptions[0]?.dateKey ?? "",
  );
  const [index, setIndex] = useState(0);
  const [showReference, setShowReference] = useState(true);
  const [selectedTranslation, setSelectedTranslation] = useState(
    translations[0].id,
  );

  const verseCards = useMemo(() => {
    if (!selectedDate || !verses[selectedDate]) {
      return [];
    }

    return Object.entries(verses[selectedDate].verses);
  }, [selectedDate]);

  const selectedCollectionLabel =
    verses[selectedDate]?.label ?? "Select a date";
  const [reference] = verseCards[index] ?? ["", ""];

  const { book, chapter, startVerse, endVerse } = parseReference(reference);
  const { verseText, loading } = useBibleVerse(
    book,
    chapter,
    startVerse,
    endVerse,
    selectedTranslation,
  );

  function showNextCard() {
    setIndex((prevIndex) => (prevIndex + 1) % verseCards.length);
    setShowReference(true);
  }

  function showPreviousCard() {
    setIndex(
      (prevIndex) => (prevIndex - 1 + verseCards.length) % verseCards.length,
    );
    setShowReference(true);
  }

  function flipCard() {
    setShowReference((previous) => !previous);
  }

  function handleDateChange(event) {
    setSelectedDate(event.target.value);
    setIndex(0);
    setShowReference(true);
  }

  function handleTranslationChange(event) {
    setSelectedTranslation(event.target.value);
  }

  return (
    <section className="verse-tool">
      <h2>Verse Memory Tool</h2>
      <p>
        Choose a sermon date, then click the card to flip between reference and
        verse text.
      </p>

      <select
        id="verse-date"
        value={selectedDate}
        onChange={handleDateChange}
        title={selectedCollectionLabel}
        aria-label={`Sermon date: ${selectedCollectionLabel}`}
      >
        {dateOptions.map((option) => (
          <option key={option.dateKey} value={option.dateKey}>
            {option.label}
          </option>
        ))}
      </select>

      <select
        id="translation"
        value={selectedTranslation}
        onChange={handleTranslationChange}
        title="Select Bible Translation"
        aria-label="Select Bible Translation"
      >
        {translations.map((translation) => (
          <option key={translation.id} value={translation.id}>
            {translation.name}
          </option>
        ))}
      </select>

      {verseCards.length === 0 ? (
        <p>No verses are available for this date yet.</p>
      ) : (
        <>
          <button type="button" className="flash-card" onClick={flipCard}>
            <span className="flash-card-label">
              {showReference ? "Reference" : "Verse"}
            </span>
            <span
              className={`flash-card-content ${showReference ? "flash-card-reference" : ""}`}
            >
              {showReference ? reference : loading ? "Loading..." : verseText}
            </span>
          </button>

          <div className="flash-card-controls">
            <button type="button" onClick={showPreviousCard}>
              Previous
            </button>
            <span>
              Card {index + 1} of {verseCards.length}
            </span>
            <button type="button" onClick={showNextCard}>
              Next
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default VerseMemoryToolPage;
