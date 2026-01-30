import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import React from 'react'
import Profile from './components/Profile'

const inter = Inter({ subsets: ['latin'] })
export const metadata: Metadata = {
	title: 'User | Herbs Magic',
	description: 'User page of Herbs Magic',
}
export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<>
			<div className="md:grid md:grid-cols-[40%_60%] bg-white">
				<div className="">
					<Profile />
				</div>
				<div className="hidden sm:block flex-no-wrap justify-center my-4 ">
					{children}
				</div>
			</div>
		</>
	)
}

// "use client";
// import { useRouter } from "next/navigation";
// import React from "react";
// import { useSelector } from "react-redux";
// import userlogo from "../../../public/images/User_fill.png";
// import Image from "next/image";
// import UserInformation from "./components/UserInformation";
// import ContactUs from "./components/ContactUs";
// import AddressInfo from "./components/AddressInfo";
// import UserOptions from "./components/UserOptions";
// import Review from "./components/Review";
// import OrdersInfo from "./components/OrdersInfo";

// const Page = () => {
//   const { user } = useSelector((state: any) => state.auth);
//   const router = useRouter();
//   React.useEffect(() => {
//     if (!user) {
//       router.push("/");
//     }
//   }, [user, router]);
//   return (
//     <div>
//       <div className="flex flex-row flex-no-wrap justify-center items-center">
//         <UserInformation />
//       </div>
//     </div>
//   );
// };

// export default Page;
