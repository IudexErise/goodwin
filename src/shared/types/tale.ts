import { AppwriteModels } from '@/lib/appwrite/appwrite';

// Это специальный тип для документов, полученных из Appwrite
export type TaleDataDocument = AppwriteModels.Document & TaleData;

export type TaleData = {
  taleName: string;
  synopsis: string;
  character: string;
  heroName: string;
  story: string;
  chaptersTitle: string[];
  chaptersText: string[];
  moral: string;
  warning: string;
  userID: string;
};
