export const STUDY_PROGRESS_STORAGE_KEY = "onthi_hub_study_v1";

export type FlashcardStatus = "known" | "unknown";
export type OralRating = "weak" | "ok" | "confident";
export type WrittenCheckStatus = "correct" | "review";

export interface StudyProgressData {
  flashcards: Record<string, FlashcardStatus>;
  oralRatings: Record<string, OralRating>;
  oralNotes: Record<string, string>;
  writtenChecks: Record<string, WrittenCheckStatus>;
  writtenNotes: Record<string, string>;
}

const EMPTY_PROGRESS: StudyProgressData = {
  flashcards: {},
  oralRatings: {},
  oralNotes: {},
  writtenChecks: {},
  writtenNotes: {},
};

export function loadStudyProgress(): StudyProgressData {
  if (typeof window === "undefined") {
    return {
      flashcards: {},
      oralRatings: {},
      oralNotes: {},
      writtenChecks: {},
      writtenNotes: {},
    };
  }
  try {
    const raw = window.localStorage.getItem(STUDY_PROGRESS_STORAGE_KEY);
    if (!raw) {
      return {
        flashcards: {},
        oralRatings: {},
        oralNotes: {},
        writtenChecks: {},
        writtenNotes: {},
      };
    }
    const parsed = JSON.parse(raw) as Partial<StudyProgressData>;
    return {
      flashcards: parsed.flashcards && typeof parsed.flashcards === "object" ? parsed.flashcards : {},
      oralRatings: parsed.oralRatings && typeof parsed.oralRatings === "object" ? parsed.oralRatings : {},
      oralNotes: parsed.oralNotes && typeof parsed.oralNotes === "object" ? parsed.oralNotes : {},
      writtenChecks:
        parsed.writtenChecks && typeof parsed.writtenChecks === "object" ? parsed.writtenChecks : {},
      writtenNotes: parsed.writtenNotes && typeof parsed.writtenNotes === "object" ? parsed.writtenNotes : {},
    };
  } catch {
    return { ...EMPTY_PROGRESS };
  }
}

export function saveStudyProgress(data: StudyProgressData): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STUDY_PROGRESS_STORAGE_KEY, JSON.stringify(data));
}

export function setFlashcardStatus(cardId: string, status: FlashcardStatus): StudyProgressData {
  const current = loadStudyProgress();
  const next: StudyProgressData = {
    ...current,
    flashcards: {
      ...current.flashcards,
      [cardId]: status,
    },
  };
  saveStudyProgress(next);
  return next;
}

export function resetFlashcardStatuses(cardIds?: string[]): StudyProgressData {
  const current = loadStudyProgress();
  if (!cardIds) {
    const next = { ...current, flashcards: {} };
    saveStudyProgress(next);
    return next;
  }
  const copy = { ...current.flashcards };
  for (const id of cardIds) {
    delete copy[id];
  }
  const next = { ...current, flashcards: copy };
  saveStudyProgress(next);
  return next;
}

export function setOralQuestionRating(key: string, rating: OralRating): StudyProgressData {
  const current = loadStudyProgress();
  const next: StudyProgressData = {
    ...current,
    oralRatings: {
      ...current.oralRatings,
      [key]: rating,
    },
  };
  saveStudyProgress(next);
  return next;
}

export function setOralQuestionNote(key: string, note: string): StudyProgressData {
  const current = loadStudyProgress();
  const copy = { ...current.oralNotes };
  if (note.trim() === "") {
    delete copy[key];
  } else {
    copy[key] = note;
  }
  const next: StudyProgressData = { ...current, oralNotes: copy };
  saveStudyProgress(next);
  return next;
}

export function setWrittenQuestionCheck(key: string, status: WrittenCheckStatus): StudyProgressData {
  const current = loadStudyProgress();
  const next: StudyProgressData = {
    ...current,
    writtenChecks: {
      ...current.writtenChecks,
      [key]: status,
    },
  };
  saveStudyProgress(next);
  return next;
}

export function setWrittenQuestionNote(key: string, note: string): StudyProgressData {
  const current = loadStudyProgress();
  const copy = { ...current.writtenNotes };
  if (note.trim() === "") {
    delete copy[key];
  } else {
    copy[key] = note;
  }
  const next: StudyProgressData = { ...current, writtenNotes: copy };
  saveStudyProgress(next);
  return next;
}
