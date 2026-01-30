'use client'
import { ProductDomaintype, ProductTypetype } from '@/types/types'
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import AddProductForm from './components/AddProductForm'
import { useQuery } from 'react-query'
import axios from 'axios'
import { LinearProgress } from '@mui/material'

const Page = () => {
    const { data: types, isLoading: typesLoading } = useQuery<ProductTypetype[]>(['productTypes'], async () => {
        const response = await axios.get('/api/productType')
        return response.data
    })
    const { data: domains, isLoading: domainsLoading } = useQuery<ProductDomaintype[]>(['productDomains'], async () => {
        const response = await axios.get('/api/productDomain')
        return response.data
    })

    return (
        <div>
            <div className='fixed top-[70px] left-0 right-0 w-full h-[4px] z-[2000]'>
                {(typesLoading || domainsLoading) && (
                    <LinearProgress sx={{
                        backgroundColor: '#EAEEB9',
                        '& .MuiLinearProgress-bar': {
                            backgroundColor: '#24423A'
                        }
                    }} />)}
            </div>
            <div className='text-center pb-4 text-[30px] sticky top-[70px] z-[50] bg-bg-light w-full text-primary uppercase tracking-[0.8px]'>ADD PRODUCT</div>

            {(types && types.length > 0 && domains && domains.length > 0) && <AddProductForm types={types} domains={domains} />}
        </div>
    )
}

export default Page