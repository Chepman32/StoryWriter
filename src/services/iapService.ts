/**
 * In-App Purchase Service
 */

import RNIap, {
  Product,
  Purchase,
  Subscription,
  requestPurchase,
  requestSubscription,
  finishTransaction,
  getProducts,
  getSubscriptions,
} from 'react-native-iap';
import {Platform} from 'react-native';

const IAP_SKUS = {
  PRO_UNLOCK: Platform.select({
    ios: 'com.storywriter.pro',
    android: 'com.storywriter.pro',
  }) as string,
  PRO_SUBSCRIPTION_MONTHLY: Platform.select({
    ios: 'com.storywriter.pro.monthly',
    android: 'com.storywriter.pro.monthly',
  }) as string,
  PRO_SUBSCRIPTION_YEARLY: Platform.select({
    ios: 'com.storywriter.pro.yearly',
    android: 'com.storywriter.pro.yearly',
  }) as string,
  THEME_PACK_1: Platform.select({
    ios: 'com.storywriter.themes.pack1',
    android: 'com.storywriter.themes.pack1',
  }) as string,
};

class IAPService {
  private connected: boolean = false;

  async initialize(): Promise<void> {
    try {
      await RNIap.initConnection();
      this.connected = true;
      console.log('IAP connection initialized');
    } catch (error) {
      console.error('Failed to initialize IAP:', error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    if (this.connected) {
      await RNIap.endConnection();
      this.connected = false;
    }
  }

  async getAvailableProducts(): Promise<Product[]> {
    try {
      const products = await getProducts({
        skus: [IAP_SKUS.PRO_UNLOCK, IAP_SKUS.THEME_PACK_1],
      });
      return products;
    } catch (error) {
      console.error('Failed to get products:', error);
      return [];
    }
  }

  async getAvailableSubscriptions(): Promise<Subscription[]> {
    try {
      const subscriptions = await getSubscriptions({
        skus: [
          IAP_SKUS.PRO_SUBSCRIPTION_MONTHLY,
          IAP_SKUS.PRO_SUBSCRIPTION_YEARLY,
        ],
      });
      return subscriptions;
    } catch (error) {
      console.error('Failed to get subscriptions:', error);
      return [];
    }
  }

  async purchaseProduct(productId: string): Promise<Purchase | null> {
    try {
      const purchase = await requestPurchase({sku: productId});
      if (purchase) {
        await finishTransaction({purchase, isConsumable: false});
        return purchase;
      }
      return null;
    } catch (error) {
      console.error('Purchase failed:', error);
      throw error;
    }
  }

  async subscribeToProduct(subscriptionId: string): Promise<Purchase | null> {
    try {
      const purchase = await requestSubscription({sku: subscriptionId});
      if (purchase) {
        await finishTransaction({purchase, isConsumable: false});
        return purchase;
      }
      return null;
    } catch (error) {
      console.error('Subscription failed:', error);
      throw error;
    }
  }

  async restorePurchases(): Promise<Purchase[]> {
    try {
      const purchases = await RNIap.getAvailablePurchases();
      return purchases;
    } catch (error) {
      console.error('Failed to restore purchases:', error);
      return [];
    }
  }
}

export const iapService = new IAPService();
export {IAP_SKUS};
