'use client'
import { getCart } from '@/redux/Features/cart/cartSlice'
import { getWishList } from '@/redux/Features/wishlist/wishlistSlice'
import { AppDispatch } from '@/redux/store'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const CartWishlistProvider = () => {

  const {user} = useSelector((state:any)=>state.auth)
  const dispatch = useDispatch<AppDispatch>()
  React.useEffect(()=>{
      if(user){
        dispatch(getWishList())
        dispatch(getCart())
      }
  },[user, dispatch])
  return (
    <></>
  )
}

export default CartWishlistProvider