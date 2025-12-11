import { ENVIRONMENT, NODE_ENV } from '../env';

export const IS_LOCAL = (() => NODE_ENV === 'development' && ENVIRONMENT === 'develop')();
export const IS_DEV_MODE = (() => NODE_ENV !== 'production')();
