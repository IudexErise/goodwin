import { AppwriteDatabase, ID } from '@/lib/appwrite/appwrite';
import { COLLECTION_ID, DATABASE_ID } from '@/shared/constants/appwrite';
import { TaleData } from '@/shared/types/tale';

/**
 * ServerAction для сохранения сказки в базе данных Appwrite
 */
export async function saveTale(tale: TaleData) {
  await AppwriteDatabase.createDocument(
    DATABASE_ID,
    COLLECTION_ID,
    ID.unique(),
    tale
  );
}
