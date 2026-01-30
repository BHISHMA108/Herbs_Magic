'use client'
import { ProductDomaintype, ProductTypetype, Producttype } from '@/types/types'
import { LinearProgress } from '@mui/material'
import axios from 'axios'
import { useParams } from 'next/navigation'
import React from 'react'
import { useQuery } from 'react-query'
import UpdateProductForm from './components/UpdateProductForm'

const Page = () => {
  const { id } = useParams()
  const { data: types, isLoading: typesLoading } = useQuery<ProductTypetype[]>(['productTypes'], async () => {
    const response = await axios.get('/api/productType')
    return response.data
  })
  const { data: domains, isLoading: domainsLoading } = useQuery<ProductDomaintype[]>(['productDomains'], async () => {
    const response = await axios.get('/api/productDomain')
    return response.data
  })
  const {
    data: product,
    isLoading,
    refetch,
    isFetching,
  } = useQuery<Producttype>(
    ["product"],
    async () => {
      let res = await axios.get(`/api/products/${id}`);
      return res.data;
    }, {
    refetchOnMount: false,
    cacheTime: 0
  }
  );
  return (
    <>
      <div className='fixed top-[70px] left-0 right-0 w-full h-[4px] z-[2000]'>
        {(isLoading || isFetching) && (
          <LinearProgress sx={{
            backgroundColor: '#EAEEB9',
            '& .MuiLinearProgress-bar': {
              backgroundColor: '#24423A'
            }
          }} />)}
      </div>
      <div className='text-center pb-4 sticky top-[70px] z-[50] bg-bg-light w-full text-[30px] text-primary uppercase tracking-[0.8px]'>UPDATE PRODUCT</div>
      {isLoading && <div className='py-3'>Loading product....</div>}
      {(isFetching && !isLoading) && <div className='py-3'>Refetching....</div>}
      {(types && types.length > 0 && domains && domains.length > 0 && product) && <UpdateProductForm types={types} domains={domains} product={product}/>}
    </>
  )
}

export default Page