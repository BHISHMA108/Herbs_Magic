'use client'
import React, { useEffect } from 'react';
import { useRouter } from "next/navigation";


const Page = () => {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the desired URL after the component mounts
    router.push('/');
  }, []); // Empty dependency array to ensure the effect runs only once after mounting

  // This component will be rendered before redirection
  return <div>Welcome...</div>;
};

export default Page;
