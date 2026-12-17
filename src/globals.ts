import { isDemoMode } from './shared/demo/config';

export const API_ROUTE = isDemoMode
  ? ''
  : 'https://accellero-33141771794.europe-north1.run.app/api/';
export const CLIENT_ID =
  '33141771794-i6rfoq62e6ui5nlri0vc4dald5t5puf3.apps.googleusercontent.com';
export const ALERTS_PAGE_SIZE = 10;
export const SHOPS_PAGE_SIZE = 10;

export const ALL_SHOPS_ITEM = {
  id: 0,
  shopId: 0,
  externalId: '',
  title: 'ALL PRODUCTS/ITEMS',
  url: '',
  brand: '',
  category: '',
  createdAt: '',
  updatedAt: '',
  description: '',
  imageUrl: '',
};
