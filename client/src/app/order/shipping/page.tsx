'use client'
import { RootState } from '@/redux/store'
import { Addresstype, BackendAddress, OrderItemtype } from '@/types/types'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React, { useState, useEffect } from 'react'
import { FiPlus } from 'react-icons/fi'
import { IoIosArrowBack } from 'react-icons/io'
import { useQuery } from 'react-query'
import { useDispatch, useSelector } from 'react-redux'
import Modal from '@/components/Modal'
import AddAddress from '@/components/AddAddress'
import { LinearProgress } from '@mui/material'
import { setAddress } from '@/redux/Features/order/orderSlice'
import Image from "next/image"

const Page = () => {
  const router = useRouter()
  const dispatch = useDispatch()
  const { user } = useSelector((state: any) => state.auth)
  const [selectedAddress, setSelectedAddress] = useState<Addresstype | null>(null)
  const { order } = useSelector<RootState, { order: OrderItemtype[] }>((state: any) => state.order)
  const [isAddAddressOpen, setIsAddAddressOpen] = React.useState(false)
  const [isEditAddressOpen, setIsEditAddressOpen] = React.useState(false)
  const [addressToEdit, setAddressToEdit] = React.useState<Addresstype | null>(null)
  const [highlightedIndex, setHighlightedIndex] = React.useState(-1)

  const [userId, setUserId] = useState<string | null>(null); // State for userId

  useEffect(() => {
    const storedData = localStorage.getItem("userData");
    if (storedData) {
      try {
        const userData = JSON.parse(storedData);
        if (userData && userData._id) {
          setUserId(userData._id);
        } else {
          console.warn("User data in localStorage is missing _id. Redirecting might be needed.");
        }
      } catch (error) {
        console.error("Error parsing user data from localStorage:", error);
      }
    } else {
      console.log("No user data found in localStorage. Redirecting might be needed.");
    }
  }, [router]);

  React.useEffect(() => {
    if (!user) {
      router.push('/')
    }
  }, [user, router])

  const {
    data: backendAddresses,
    isLoading,
    refetch,
    isFetching,
    error,
  } = useQuery<BackendAddress[], Error>(
    ["addresses", userId],
    async () => {
      const res = await axios.get("/api/addresses", {
        params: { user: userId },
        headers: {
          Authorization: `Bearer ${user}`,
        },
      });
      return res.data;
    },
    {
      enabled: !!userId,
    }
  );

  // Transform backend addresses to frontend format
  const addresses = React.useMemo<Addresstype[]>(() => {
    if (!backendAddresses) return []
    
    return backendAddresses.map(addr => ({
      _id: addr._id,
      Name: addr.fullName,
      Phone: addr.contact,
      Pincode: addr.pincode,
      Landmark: addr.street,
      Address: `${addr.flat || ''}, ${addr.street || ''}`.trim(),
      Locality: addr.street,
      AddrType: addr.addressType,
      defaultAddress: addr.defaultAddress,
    }))
  }, [backendAddresses])

  useEffect(() => {
    if (addresses && addresses.length > 0) {
      setSelectedAddress(addresses[0])
      setHighlightedIndex(0)
    }
  }, [addresses])

  useEffect(() => {
    if (order.length === 0) {
      router.push('/cart')
    }
  }, [order, router])

  const handleAddAddress = () => {
    setAddressToEdit(null)
    setIsAddAddressOpen(true)
  }

  const handleProceed = () => {
    if (selectedAddress) {
      dispatch(setAddress(selectedAddress))
      router.push('/order/payment')
    }
  }

  const handleEdit = (address: Addresstype) => {
    setAddressToEdit(address)
    setIsEditAddressOpen(true)
  }

  const handleDelete = async (addressId: string | undefined) => {
    try {
      if (!window.confirm('Are you sure you want to delete this address?')) {
        return
      }
      
      await axios.delete(`/api/addresses/?id=${addressId}`, {
        headers: { Authorization: `Bearer ${user}` },
      })
      
      if (selectedAddress && selectedAddress._id === addressId) {
        setSelectedAddress(null)
      }
      
      refetch()
    } catch (error) {
      console.error('Error deleting address:', error)
      alert('Failed to delete address. Please try again.')
    }
  }

  const transformToBackendFormat = (address: Addresstype): BackendAddress => {
    const [flat, ...streetParts] = address.Address.split(',')
    return {
      fullName: address.Name,
      contact: address.Phone,
      pincode: address.Pincode,
      street: streetParts.join(',').trim() || address.Landmark,
      flat: flat.trim(),
      addressType: address.AddrType,
      defaultAddress: address.defaultAddress || false
    }
  }

  const handleAddressSubmit = async (address: Addresstype, isEdit: boolean) => {
    const backendData = {
      ...transformToBackendFormat(address),
      user: userId,
    };
    const config = {
      headers: {
        Authorization: `Bearer ${user}`,
        'Content-Type': 'application/json'
      },
    }

    try {
      let response
      
      if (isEdit && address._id) {
        response = await axios.put(
          `/api/addresses/?id=${address._id}`,
          backendData,
          config
        )
      } else {
        response = await axios.post(
          "/api/addresses",
          backendData,
          config
        )
      }

      refetch()
      return response.data
    } catch (error) {
      console.error('Error saving address:', error)
      if (axios.isAxiosError(error)) {
        console.error('Error details:', error.response?.data)
        throw new Error(error.response?.data?.message || 'Failed to save address')
      }
      throw error
    }
  }

  if (error) {
    return <div className="p-4 text-red-500">Error loading addresses: {error.message}</div>
  }

  return (
    <>
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #CBD5E0;
          border-radius: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #A0AEC0;
        }
        
        @media (max-width: 640px) {
          .custom-scrollbar::-webkit-scrollbar {
            width: 3px;
          }
        }
      `}</style>

      {user && order.length > 0 && (
        <div className='mt-[4px] h-[calc(100vh_-_174px)] sm:h-[calc(100vh_-_180px)] overflow-auto'>
          <div className='fixed top-[70px] left-0 right-0 w-full h-[4px] z-2'>
            {(isLoading || isFetching) && (
              <LinearProgress sx={{
                backgroundColor: '#EAEEB9',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: '#24423A'
                }
              }} />)}
          </div>

          {/* Header */}
          <div className='relative flex flex-col items-center px-4 sm:px-6'>
            <div className='text-center text-primary text-[20px] sm:text-[25px] font-semibold tracking-[0.25px] uppercase'>
              SHIPPING
            </div>
            <div className='absolute top-0 left-2 sm:left-4 p-1 m-1 cursor-pointer' onClick={() => router.back()}>
              <IoIosArrowBack size={20} className='sm:w-6 sm:h-6' />
            </div>
          </div>

          {/* Progress Bar */}
          <div className='w-full flex items-center justify-center my-4 mt-6 px-6 sm:px-8'>
            <div className='relative w-full sm:w-[70%] max-w-md flex items-center justify-center'>
              <div className='h-[3px] sm:h-[4px] w-full bg-[#B3B3B3] rounded-full'></div>
              <div className='absolute left-0 w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] rounded-full bg-primary'></div>
              <div className='absolute right-0 w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] rounded-full bg-[#B3B3B3]'></div>
              <div className='absolute left-1/2 -translate-x-1/2 w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] rounded-full bg-[#B3B3B3]'></div>
            </div>
          </div>

          {isLoading && (
            <div className='text-[16px] sm:text-[18px] font-medium mx-4 sm:mx-5 text-primary my-4 sm:my-5'>
              Loading your addresses...
            </div>
          )}

          {/* Address Container */}
          <div className='mx-3 sm:mx-4 my-4 mt-4 sm:mt-6 pb-20 sm:pb-24'>
            <div className='max-w-[800px] mx-auto bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden'>
              {/* Header */}
              <div className='bg-gradient-to-r from-[#24423A] to-[#2a4d3f] px-3 sm:px-4 py-3'>
                <h3 className='text-white font-medium text-[14px] sm:text-[16px]'>Select Delivery Address</h3>
              </div>
              
              {/* Scrollable Content */}
              <div 
                className='max-h-[160px] sm:max-h-[180px] md:max-h-[200px] overflow-y-auto bg-gray-50 custom-scrollbar'
                style={{
                  scrollbarWidth: 'thin', 
                  scrollbarColor: '#CBD5E0 transparent'
                }}
              >
                {addresses && addresses.length > 0 ? (
                  addresses.map((address, index) => (
                    <div 
                      key={address._id}
                      className={`relative m-1.5 sm:m-2 p-2 sm:p-3 bg-white rounded-lg border transition-all duration-200 cursor-pointer hover:shadow-md ${
                        highlightedIndex === index 
                          ? 'border-[#24423A] shadow-md ring-1 ring-[#24423A] ring-opacity-30' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => {
                        setHighlightedIndex(index)
                        setSelectedAddress(address)
                      }}
                    >
                      {/* Selected indicator */}
                      {highlightedIndex === index && (
                        <div className='absolute top-0 left-0 w-1 h-full bg-[#24423A] rounded-l-lg'></div>
                      )}
                      
                      {/* Address Header */}
                      <div className='flex items-center justify-between mb-1.5 sm:mb-2'>
                        <div className='flex items-center gap-1.5 sm:gap-2'>
                          <div className='w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center bg-[#24423A] bg-opacity-10 rounded-full'>
                            <Image 
                              src={address.AddrType === 'Home' ? '/images/home-address.png' : '/images/work-address.png'} 
                              width={14} 
                              height={14} 
                              className="sm:w-4 sm:h-4"
                              alt={`${address.AddrType} Address`} 
                            />
                          </div>
                          <div className='flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-0'>
                            <span className='text-[#24423A] font-medium text-[12px] sm:text-[14px]'>
                              {address.AddrType} Address
                            </span>
                            {address.defaultAddress && (
                              <span className='sm:ml-2 inline-flex items-center px-1 sm:px-1.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-medium bg-green-100 text-green-800 w-fit'>
                                Default
                              </span>
                            )}
                          </div>
                        </div>
                        
                        {/* Radio button indicator */}
                        <div className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          highlightedIndex === index 
                            ? 'border-[#24423A] bg-[#24423A]' 
                            : 'border-gray-300'
                        }`}>
                          {highlightedIndex === index && (
                            <div className='w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white'></div>
                          )}
                        </div>
                      </div>

                      {/* Address Details */}
                      <div className='text-gray-700 text-[11px] sm:text-[12px] leading-3 sm:leading-4 mb-2 sm:mb-3'>
                        <div className='font-medium text-gray-900 mb-0.5'>{address.Name}</div>
                        <div className='mb-0.5'>{address.Phone}</div>
                        <div className='text-[10px] sm:text-[11px] text-gray-600 leading-3'>
                          {address.Address}<br />
                          {address.Locality}<br />
                          {address.Pincode}
                        </div>
                      </div>
                   
                      {/* Action buttons */}
                      <div className="flex gap-1.5 sm:gap-2">
                        <button 
                          className="flex-1 bg-white border border-[#24423A] text-[#24423A] text-[10px] sm:text-[11px] font-medium py-1 sm:py-1.5 px-2 sm:px-3 rounded-md hover:bg-[#24423A] hover:text-white transition-colors duration-200"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleEdit(address)
                          }} 
                        >
                          Edit
                        </button>
                        <button 
                          className="flex-1 bg-white border border-red-300 text-red-600 text-[10px] sm:text-[11px] font-medium py-1 sm:py-1.5 px-2 sm:px-3 rounded-md hover:bg-red-50 transition-colors duration-200"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDelete(address._id)
                          }} 
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  !isLoading && (
                    <div className="text-center p-6 sm:p-8">
                      <div className='w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 bg-gray-100 rounded-full flex items-center justify-center'>
                        <svg className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <p className="text-[16px] sm:text-lg text-gray-600 font-medium">No addresses found</p>
                      <p className="text-[12px] sm:text-sm text-gray-500 mt-1">Add your first delivery address to continue</p>
                      <button 
                        onClick={handleAddAddress}
                        className="mt-3 sm:mt-4 px-4 sm:px-6 py-2 bg-[#24423A] text-white rounded-lg hover:bg-opacity-90 transition-opacity duration-200 font-medium text-[13px] sm:text-[14px]"
                      >
                        Add Your First Address
                      </button>
                    </div>
                  )
                )}
              </div>
              
              {/* Add New Address Section */}
              {addresses && addresses.length > 0 && (
                <div className='bg-white border-t border-gray-200'>
                  <button 
                    className='w-full p-3 sm:p-4 flex items-center justify-center gap-2 sm:gap-3 hover:bg-gray-50 transition-colors duration-200'
                    onClick={handleAddAddress}
                  >
                    <div className='w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-dashed border-[#24423A] flex items-center justify-center'>
                      <FiPlus size={16} className='sm:w-5 sm:h-5' color="#24423A" />
                    </div>
                    <span className='font-medium text-[13px] sm:text-[15px] text-[#24423A]'>Add New Address</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          <Modal isOpen={isAddAddressOpen} onChange={() => setIsAddAddressOpen(false)}>
            <AddAddress 
              refetch={refetch} 
              toggleOpen={setIsAddAddressOpen}
              editMode={false}
              addressData={null}
              onSubmit={handleAddressSubmit}
              setAddressId={() => {}}
            />
          </Modal>
          
          <Modal isOpen={isEditAddressOpen} onChange={() => setIsEditAddressOpen(false)}>
            <AddAddress 
              refetch={refetch} 
              toggleOpen={setIsEditAddressOpen}
              editMode={true}
              addressData={addressToEdit}
              onSubmit={handleAddressSubmit}
              setAddressId={() => {}}
            />
          </Modal>

          {/* Fixed Bottom Button */}
          {addresses && addresses.length > 0 && (
            <div className='w-full bg-white shadow-lg border-t z-[2001] fixed bottom-0 py-2 sm:py-3 flex items-center justify-center px-4'>
              <button 
                className='bg-[#24423A] text-[#F9FFF0] text-[18px] sm:text-[22px] md:text-[25px] font-semibold px-6 sm:px-8 py-2.5 sm:py-3 rounded-[10px] sm:rounded-[12px] font-["Work_Sans"] disabled:opacity-50 disabled:cursor-not-allowed shadow-md w-full max-w-sm sm:max-w-md' 
                onClick={handleProceed}
                disabled={!selectedAddress}
              >
                Proceed
              </button>
            </div>
          )}
        </div>
      )}
    </>
  )
}

export default Page