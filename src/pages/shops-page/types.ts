export type Shop = {
  id: number;
  userId: number;
  marketplace: string;
  name: string;
  isActive: boolean;
  createdAt: string;
};

export type ShopsApiResponse = Shop[] | { shops: Shop[] };

export type CreateShopPayload = {
  apiToken: string;
  marketplace: 'wildberries';
  name: string;
  wbReportTimezone: string;
};

export type CreateTelegramLinkResponse = {
  deepLink: string;
  expiresAt: string;
  linkCode: string;
};
