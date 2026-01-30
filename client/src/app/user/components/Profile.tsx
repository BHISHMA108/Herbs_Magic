'use client'
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useSelector } from "react-redux";
import UserOptions from "./UserOptions";
import { decodeAndStoreUserData, UserData } from "@/utils/UserData";

const Profile = () => {
    const { user } = useSelector((state: any) => state.auth);
    const [userData, setUserData] = useState<UserData | null>(null);

    useEffect(() => {
        const storedUserData = decodeAndStoreUserData();
        if (storedUserData) {
            setUserData(storedUserData);
        }
    }, []);

    return (
        <div className='md:mx-10 bg-[white]'>
            {userData && (
                <p className="text-[#FFF8F8] text-[20px] font-medium tracking-[1px] capitalize">
                    {userData.firstName} {userData.lastName}
                </p>
            )}
            <div className="flex flex-row flex-no-wrap justify-center items-center md:block">
                <UserOptions />
            </div>
        </div>
    );
}

export default Profile;
