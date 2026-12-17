import type {
  ShopAiSettings,
  ShopAiTemplate,
  ShopAiTemplateCategory,
  UpsertShopAiSettingsPayload,
  UpsertShopAiTemplatePayload,
} from '../../pages/shop-settings/services';
import type { Alert, CreateAlertPayload, Product } from '../../pages/shop-settings/types';
import type { Shop } from '../../pages/shops-page/types';

const demoDate = '2026-10-05T12:00:00Z';
const shopNames = ['Nord Home', 'Studio Forma', 'Orbit Gear'];
const shops: Shop[] = shopNames.map((name, index) => ({
  id: index + 1,
  userId: 1,
  marketplace: 'wildberries',
  name,
  isActive: index !== 2,
  createdAt: demoDate,
}));

const productTitles = [
  ['Linen bedding set', 'Ceramic mug', 'Cotton throw'],
  ['Canvas tote', 'Undated planner', 'Desk organizer'],
  ['Travel backpack', 'Insulated bottle', 'Packing cubes'],
];
const products: Product[] = shops.flatMap((shop, index) =>
  productTitles[index].map((title, productIndex) => ({
    id: shop.id * 100 + productIndex + 1,
    shopId: shop.id,
    externalId: String(410000 + shop.id * 100 + productIndex + 1),
    title,
    brand: shop.name,
    category: ['Home', 'Lifestyle', 'Travel'][index],
    description: title,
    imageUrl: '',
    url: '',
    createdAt: demoDate,
    updatedAt: demoDate,
  }))
);

const alerts: Alert[] = shops.flatMap((shop) => [
  makeAlert(shop.id, shop.id * 100 + 1, {
    type: 'stock_low',
    productId: shop.id * 100 + 1,
  }),
  makeAlert(shop.id, shop.id * 100 + 2, {
    type: 'price_drop',
    productId: [shop.id * 100 + 2, shop.id * 100 + 3],
    payload: { percent: 15, mode: 'any' },
  }),
]);

const templateCategories: ShopAiTemplateCategory[] = ['positive', 'neutral', 'negative'];
const prompts = [
  'Thank the customer and mention one detail from their review.',
  'Acknowledge the feedback and offer one practical tip.',
  'Apologize for the issue and invite the customer to contact support.',
];

const aiSettings = new Map<number, ShopAiSettings>(
  shops.map((shop) => [shop.id, {
    id: shop.id,
    shopId: shop.id,
    brandName: shop.name,
    brandDescription: 'Thoughtfully designed essentials for everyday use.',
    representativeName: 'Alex',
    signature: `The ${shop.name} team`,
    toneOfVoice: 'friendly',
    responseLength: 'medium',
    addressing: 'vy',
    emojiMode: 'minimal',
    isActive: shop.isActive,
    rules: [],
    templates: templateCategories.map((category, index) => ({
      id: shop.id * 100 + index + 1,
      category,
      customPrompt: prompts[index],
      enabled: true,
      toneVoiceOverride: category === 'negative' ? 'empathic' : '',
    })),
    createdAt: demoDate,
    updatedAt: demoDate,
  }])
);

let nextShopId = shops.length + 1;
let nextAlertId = 1000;
let nextTemplateId = 1000;

function makeAlert(shopId: number, id: number, payload: CreateAlertPayload): Alert {
  const messages = {
    stock_zero: 'Out of stock',
    stock_low: 'Stock is below the threshold',
    price_drop: payload.payload?.percent
      ? `Price dropped by ${payload.payload.percent}%`
      : 'Price dropped below the threshold',
  };

  return {
    id,
    shopId,
    type: payload.type,
    productId: payload.productId ?? null,
    productSizeId: 0,
    severity: 'medium',
    status: 'active',
    message: messages[payload.type],
    payload: payload.payload ?? null,
    scope: payload.productId == null ? 'shop' : 'product',
    triggeredAt: demoDate,
    resolvedAt: '',
    aiRecommendationId: 0,
  };
}

export const demoData = {
  listShops: () => [...shops],

  createShop(name: string, marketplace: string): Shop {
    const shop = {
      id: nextShopId++,
      userId: 1,
      marketplace,
      name,
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    shops.push(shop);
    return shop;
  },

  listProducts: (shopId: number) => products.filter((product) => product.shopId === shopId),

  listAlerts(shopId: number, limit: number, offset: number) {
    const items = alerts.filter((alert) => alert.shopId === shopId);
    return { alerts: items.slice(offset, offset + limit), limit, offset, total: items.length };
  },

  saveAlert(shopId: number, payload: CreateAlertPayload, alertId?: number) {
    const id = alertId ?? nextAlertId++;
    const alert = makeAlert(shopId, id, payload);
    const index = alerts.findIndex((item) => item.shopId === shopId && item.id === id);
    if (index === -1) alerts.unshift(alert);
    else alerts[index] = alert;
  },

  deleteAlert(shopId: number, alertId: number) {
    const index = alerts.findIndex((alert) => alert.shopId === shopId && alert.id === alertId);
    if (index !== -1) alerts.splice(index, 1);
  },

  getAiSettings: (shopId: number) => aiSettings.get(shopId) ?? null,

  saveAiSettings(shopId: number, payload: UpsertShopAiSettingsPayload): ShopAiSettings {
    const previous = aiSettings.get(shopId);
    const now = new Date().toISOString();
    const settings = {
      ...payload,
      id: previous?.id ?? shopId,
      shopId,
      createdAt: previous?.createdAt ?? now,
      updatedAt: now,
      rules: previous?.rules ?? [],
      templates: previous?.templates ?? [],
    };
    aiSettings.set(shopId, settings);
    return settings;
  },

  saveAiTemplate(
    shopId: number,
    category: ShopAiTemplateCategory,
    payload: UpsertShopAiTemplatePayload
  ): ShopAiTemplate {
    const settings = aiSettings.get(shopId);
    if (!settings) throw new Error('Save AI settings before editing templates');

    const existing = settings.templates.find((template) => template.category === category);
    const template = { ...payload, category, id: existing?.id ?? nextTemplateId++ };
    aiSettings.set(shopId, {
      ...settings,
      templates: [...settings.templates.filter((item) => item.category !== category), template],
    });
    return template;
  },
};
