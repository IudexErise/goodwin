import { AppwriteDatabase, Query } from '@/lib/appwrite/appwrite';
import { COLLECTION_ID, DATABASE_ID } from '@/shared/constants/appwrite';
import { TaleDataDocument } from '@/shared/types/tale';

/**
 * ServerAction для сохранения сказки в базе данных Appwrite
 */
export async function getTales(userID: string) {
  const result = await AppwriteDatabase.listDocuments<TaleDataDocument>(
    DATABASE_ID,
    COLLECTION_ID,
    [Query.equal('userID', userID)]
  );

  return result;
}
