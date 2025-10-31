import { OfferLetterFormData } from '../types/offerLetter';

const STORAGE_KEY = 'offer_letter_draft';

export const saveDraft = (data: OfferLetterFormData): void => {
  try {
    const dataToSave = {
      ...data,
      company_logo: undefined,
      signatory_signature: undefined,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  } catch (error) {
    console.error('Error saving draft:', error);
  }
};

export const loadDraft = (): OfferLetterFormData | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Error loading draft:', error);
  }
  return null;
};

export const clearDraft = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing draft:', error);
  }
};
