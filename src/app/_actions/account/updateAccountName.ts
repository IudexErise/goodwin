import { AppwriteAccount } from '@/lib/appwrite/appwrite';

// ServerAction для изменения имени пользователя в базе данных Appwrite

export async function updateAccountName(newUserName: string) {
  await AppwriteAccount.updateName(newUserName);
}
