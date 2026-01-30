import axios from 'axios';

export interface Offer {
  _id: string;
  couponTitle: string;
  couponID: string;
  couponStatus: string;
}

export interface CouponAnalyticsData {
  _id: string;
  offer: Offer;
  couponsAppliedCount: number;
  couponsInSuccessfulPurchasesCount: number;
  createdAt: string;
  updatedAt: string;
}


export const fetchCouponAnalytics = async (): Promise<CouponAnalyticsData[]> => {
  try {
    const response = await axios.get('/api/coupons', {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching coupon analytics:', error);
    throw error;
  }
};

export const fetchSingleCouponAnalytics = async (offerId: string): Promise<CouponAnalyticsData> => {
  try {
    const response = await axios.get(`/api/coupons/${offerId}`, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching coupon analytics for offer ${offerId}:`, error);
    throw error;
  }
};