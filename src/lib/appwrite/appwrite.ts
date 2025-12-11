import { Client, Account, Databases } from 'appwrite';

import { ENDPOINT_URL, PROJECT_ID } from '@/shared/constants/appwrite';

export const client = new Client();

client.setEndpoint(ENDPOINT_URL).setProject(PROJECT_ID);

export const AppwriteAccount = new Account(client);
export const AppwriteDatabase = new Databases(client);

export { ID, Query } from 'appwrite';
export type { Models as AppwriteModels } from 'appwrite';
