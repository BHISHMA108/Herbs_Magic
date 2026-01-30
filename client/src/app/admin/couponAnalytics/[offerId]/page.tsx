// src/app/couponAnalytics/[offerId]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { CouponAnalyticsData } from '@/types/types';

const Page = () => {
  const params = useParams();
  const offerId = params.offerId as string;
  
  const [analytics, setAnalytics] = useState<CouponAnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSingleCouponAnalytics = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(`/api/coupons/${offerId}`);
        setAnalytics(response.data.data);
        setIsLoading(false);
      } catch (err) {
        setError('Failed to load coupon analytics');
        setIsLoading(false);
      }
    };

    if (offerId) {
      fetchSingleCouponAnalytics();
    }
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>Loading coupon analytics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen text-red-500">
        <p>{error}</p>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>No analytics found for this coupon</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">{analytics.offer.couponTitle} Analytics</h1>
      
      <div className="bg-white shadow-lg border rounded-lg p-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">Coupon Details</h2>
            <p><strong>Coupon ID:</strong> {analytics.offer.couponID}</p>
            <p><strong>Status:</strong> {analytics.offer.couponStatus? "Active" : "Inactive"}</p>
          </div>
          
          <div>
            <h2 className="text-xl font-semibold mb-4">Performance Metrics</h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Coupons Applied:</span>
                <strong>{analytics.couponsAppliedCount}</strong>
              </div>
              <div className="flex justify-between">
                <span>Successful Purchases:</span>
                <strong>{analytics.couponsInSuccessfulPurchasesCount}</strong>
              </div>
              <div className="flex justify-between">
                <span>Conversion Rate:</span>
                <strong>
                  {analytics.couponsAppliedCount > 0 
                    ? ((analytics.couponsInSuccessfulPurchasesCount / analytics.couponsAppliedCount) * 100).toFixed(2) + '%'
                    : 'N/A'}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
