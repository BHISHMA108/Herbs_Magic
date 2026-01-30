"use client";
import Image from 'next/image';
import Link from 'next/link'; // Import Link from Next.js

import styles from './selectScan.module.css'

export default function Home() {
  return (
    <div className="w-full max-w-7xl mx-auto">

      {/* Main Content */}
      <main className="px-5 py-6">
        <section className="max-w-4xl mx-auto text-center py-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Quick Scan</h1>
          <p className="text-gray-600 max-w-2xl mx-auto mb-12">
            Advanced face and hair scan technology that identifies your unique concerns, delivering
            personalized product recommendations for complete skincare and haircare.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {/* Skin Problem Card */}
            <div className="w-full md:w-5/12 border border-gray-200 rounded-lg relative h-72 overflow-hidden">
              <div className="p-6 text-left h-full flex flex-col">
                <h2 className="text-xl font-medium text-gray-800 mb-3">For Skin Problem</h2>
                <p className="text-sm text-gray-600 mb-5 pr-28">
                  Quickly Scan or Upload a Photo to Identify Your Skin Concerns and Receive
                  Personalized Product Recommendations
                </p>
                <button className="bg-[#003334] text-white px-4 py-2 rounded text-sm mt-auto self-start">
                <Link href="/selectScan/face">Scan Now</Link>
                </button>
              </div>
              <div className="absolute right-5 bottom-5 w-32 h-32">
                <img src={'/images/selectScan1.png'} alt="Skin scan illustration" className="w-full h-full object-contain" />
              </div>
            </div>

            {/* Hair Problem Card */}
            <div className="w-full md:w-5/12 border border-gray-200 rounded-lg relative h-72 overflow-hidden">
              <div className="p-6 text-left h-full flex flex-col">
                <h2 className="text-xl font-medium text-gray-800 mb-3">For Hair Problem</h2>
                <p className="text-sm text-gray-600 mb-5 pr-28">
                  Quickly Scan or Upload a Photo to Identify Hair Concerns and Receive Tailored Haircare
                  Product Recommendations
                </p>
                <button className="bg-[#003334] text-white px-4 py-2 rounded text-sm mt-auto self-start">
                <Link href="/selectScan/hair">Scan Now</Link>
                </button>
              </div>
              <div className="absolute right-5 bottom-5 w-32 h-32">
                <img src={'/images/selectScan2.png'} alt="Hair scan illustration" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}