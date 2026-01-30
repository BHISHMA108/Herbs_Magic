// src/app/couponAnalytics/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CouponAnalyticsData } from '@/types/types';
import { fetchCouponAnalytics } from './utils/api';
import Link from 'next/link';
const Page = () => {
  const [analytics, setAnalytics] = useState<CouponAnalyticsData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        setIsLoading(true);
        const data = await fetchCouponAnalytics();
        setAnalytics(data);
        setIsLoading(false);
      } catch (err) {
        setError('Failed to load coupon analytics');
        setIsLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  const handleCouponClick = (offerId: string) => {
    router.push(`/couponAnalytics/${offerId}`);
  };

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

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Coupon Analytics</h1>
      
      {analytics.length === 0 ? (
        <p className="text-center text-gray-500">No coupon analytics available</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {analytics.map((item) => (
            <Link 
              key={item._id} 
              className="bg-white shadow-lg border rounded-lg p-6 cursor-pointer hover:shadow-lg transition-shadow"
             // onClick={() => handleCouponClick(item.offer._id)}
            href={`/admin/couponAnalytics/${item.offer._id}`}
            >
              <h2 className="text-xl font-semibold mb-2">{item.offer.couponTitle}</h2>
              <div className="space-y-2">
                <p>Coupon ID: {item.offer.couponID}</p>
                <p>Status: {item.offer.couponStatus? "Active" : "Inactive"}</p>
                <div className="flex justify-between mt-4">
                  <div>
                    <p className="text-sm text-gray-600">Applied Count</p>
                    <p className="font-bold">{item.couponsAppliedCount}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Successful Purchases</p>
                    <p className="font-bold">{item.couponsInSuccessfulPurchasesCount}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Page;
