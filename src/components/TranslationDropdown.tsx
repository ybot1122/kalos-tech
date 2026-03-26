import { useState, useEffect } from "react";

interface BibleVersion {
  id: string;
  version: string;
  localVersionName: string;
  localVersionAbbreviation: string;
  language: {
    name: string;
  };
}

interface TranslationDropdownProps {
  selectedTranslation: string;
  onTranslationChange: (translationId: string) => void;
}

export function TranslationDropdown({
  selectedTranslation,
  onTranslationChange,
}: TranslationDropdownProps) {
  const [versions, setVersions] = useState<BibleVersion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchVersions() {
      try {
        const response = await fetch(
          "https://cdn.jsdelivr.net/gh/wldeh/bible-api/bibles/bibles.json",
        );
        if (!response.ok) {
          throw new Error("Failed to fetch Bible versions");
        }
        const data: BibleVersion[] = await response.json();
        const filteredData = data.filter((version) =>
          ["ASV", "LSV", "WEBUS", "KJVCPB"].includes(
            version.localVersionAbbreviation,
          ),
        );
        setVersions(filteredData);
        // Set default to first version if none selected
        if (!selectedTranslation && filteredData.length > 0) {
          onTranslationChange(filteredData[0].id);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    }

    fetchVersions();
  }, [selectedTranslation, onTranslationChange]);

  if (loading) {
    return (
      <select disabled>
        <option>Loading translations...</option>
      </select>
    );
  }

  if (error) {
    return (
      <select disabled>
        <option>Error loading translations</option>
      </select>
    );
  }

  return (
    <select
      id="translation"
      value={selectedTranslation}
      onChange={(e) => onTranslationChange(e.target.value)}
      title="Select Bible Translation"
      aria-label="Select Bible Translation"
    >
      {versions.map((version) => (
        <option key={version.id} value={version.id}>
          {version.localVersionAbbreviation} - {version.language.name}
        </option>
      ))}
    </select>
  );
}
