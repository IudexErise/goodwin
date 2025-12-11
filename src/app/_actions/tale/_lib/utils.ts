import { DOCUMENT_ATTRIBUTE_LIMITS } from '@/shared/constants/appwrite';

import { OptionsFetchTale } from './types';
import { TaleData } from '@/shared/types/tale';

/**
 * Утилита для форматирования сказки от ChatGPT для сохранения в базу данных Appwrite.
 */
export const formatRawTale = (rawTale: any, options: OptionsFetchTale) => {
  const tale: TaleData = {
    warning: String(rawTale?.warning || '').substring(
      0,
      DOCUMENT_ATTRIBUTE_LIMITS.ERROR
    ),
    taleName: String(rawTale?.taleName || '').substring(
      0,
      DOCUMENT_ATTRIBUTE_LIMITS.TALE_NAME
    ),
    synopsis: String(rawTale?.synopsis || '').substring(
      0,
      DOCUMENT_ATTRIBUTE_LIMITS.SYNOPSIS
    ),
    moral: String(rawTale?.moral || '').substring(
      0,
      DOCUMENT_ATTRIBUTE_LIMITS.MORAL
    ),
    character: options?.character || '',
    heroName: options?.heroName || '',
    story: options?.story || '',
    userID: options?.userID || '',
    chaptersTitle: [],
    chaptersText: [],
  };

  if (rawTale?.chaptersTitle && Array.isArray(rawTale.chaptersTitle)) {
    tale.chaptersTitle = rawTale.chaptersTitle.map((title: any) =>
      String(title).substring(0, DOCUMENT_ATTRIBUTE_LIMITS.CHAPTER_TITLE)
    );
  }

  if (rawTale?.chaptersText && Array.isArray(rawTale.chaptersText)) {
    tale.chaptersText = rawTale.chaptersText.map((text: any) =>
      String(text).substring(0, DOCUMENT_ATTRIBUTE_LIMITS.CHAPTER_TEXT)
    );
  }

  return tale;
};
