'use client'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { decodeAndStoreUserData } from '@/utils/UserData'

interface AdminProps {
    children: React.ReactNode
}

const Admin: React.FC<AdminProps> = ({ children }) => {
    const { user } = useSelector((state: any) => state.auth)
    const router = useRouter()
    
    const [userRole, setUserRole] = useState<string | null>(null)

    useEffect(() => {
        const userData = decodeAndStoreUserData()
        setUserRole(userData?.role || null)
    }, [])

    useEffect(() => {
        if (userRole === null) return // Prevent running until `userRole` is set ,Previously it was redirecting to home page because userRole was null intially , after each render it was redirecting to home page.
        if (!(user && userRole === 'admin')) {
            router.push('/')
        }
    }, [user, userRole, router])

    return (
        <>
            {(user && userRole === 'admin') && (
                <section className='mt-4'>
                    {children}
                </section>
            )}
        </>
    )
}

export default Admin
