// ID проекта в Appwrite
export const ENDPOINT_URL = 'https://api.goodwin-tales.com/v1';

// ID проекта в Appwrite
export const PROJECT_ID = '655d1b45714fe1760cc6';

// ID базы данных в Appwrite
export const DATABASE_ID = '66a7fd7f00258b9d6d13';

// ID коллекции в Appwrite
export const COLLECTION_ID = '66a8c525001cbcdad652';

/**
 * Лимиты для артрибутов в документах для БД
 *
 * Они нужны для случаев, когда GPT генерирует текст больше, чем
 * может вместить в себя БД.
 *
 * TODO Нужно подумать продуктовой логикой обрезания текста.
 * Сейчас длинные строки просто обрезаютя. Возможно стоит отредактировать промпт?
 */
export const DOCUMENT_ATTRIBUTE_LIMITS = {
  ERROR: 100,
  TALE_NAME: 250,
  SYNOPSIS: 1000,
  MORAL: 1000,
  CHAPTER_TITLE: 350,
  CHAPTER_TEXT: 2000,
};
