import { Addresstype, CartItem, OrderItemtype } from '@/types/types'
import {createSlice, PayloadAction, current} from '@reduxjs/toolkit'

export interface initialState {
    order: OrderItemtype[]
    COD: boolean,
    address: Addresstype | null,
    couponCode: number,
    isError: boolean
    isSuccess: boolean
    isLoading: boolean
    message: string
}

const initialState: initialState ={
    order: [],
    COD:false,
    couponCode:0,
    address: null,
    isError: false,
    isSuccess: false,
    isLoading: false,
    message:''
}


export const orderSlice = createSlice({
    name: 'order',
    initialState, 
    reducers: {
        reset: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = "";
            state.order = []
            state.COD = false
            state.couponCode = 0
            state.address = null
        },
        initializeOrder: (state,action:PayloadAction<item[]>) =>{
           let newCart:OrderItemtype[] = []
           action.payload.forEach((item:item)=>{
               newCart.push({
                productName: item.productName,
                productId: item['productID'],
                image: {
                    imageData: item.image.imageData
                },
                _id: item._id,
                mrpPrice: item.mrpPrice,
                sellingPrice:item.sellingPrice,
                offerPrice:item.offerPrice,
                gst: item.gst,
                cartQuantity: item.productQuantity||1,
                averageReview:item.averageReview,
               })
           })
           state.order = newCart

        },
        increaseQty : (state, action:PayloadAction<string>)=>{
            let order = current(state.order)
            let nl = order.map(obj=> {
                if(obj._id ===action.payload){
                    let ni = JSON.parse(JSON.stringify(obj))
                    ni.cartQuantity = ni.cartQuantity +1
                    return ni
                }else{
                    return obj
                }
            })
            let item:any = order.filter((i)=> i._id === action.payload)[0]
            let newList:OrderItemtype[] = order.filter((i)=> i._id !== action.payload)
            let newItem = JSON.parse(JSON.stringify(item))
            newItem.cartQuantity = newItem.cartQuantity+1
            newList.unshift(newItem)
            state.order = nl  
        },
        decreaseQty:(state, action:PayloadAction<string>)=>{
            let order = current(state.order)
            let nl = order.map(obj=> {
                if(obj._id ===action.payload){
                    let ni = JSON.parse(JSON.stringify(obj))
                    ni.cartQuantity = ni.cartQuantity -1
                    return ni
                }else{
                    return obj
                }
            })
            let item:any = order.filter((i)=> i._id === action.payload)[0]
            let newList:OrderItemtype[] = order.filter((i)=> i._id !== action.payload)
            let newItem = JSON.parse(JSON.stringify(item))
            newItem.cartQuantity = newItem.cartQuantity-1
            newList.unshift(newItem)
            state.order = nl
        },
        deleteItem:(state, action:PayloadAction<string>)=>{
            let order  = current(state.order)
            let newList: OrderItemtype[] = order.filter((i)=> i._id !== action.payload)
            state.order = newList
        },
        setCOD:(state,action:PayloadAction<boolean>)=>{
           state.COD = action.payload
        },
        setCouponCode: (state, action: PayloadAction<number>)=>{
            state.couponCode = action.payload
        },
        setAddress: (state, action:PayloadAction<Addresstype |null>)=>{
            state.address = action.payload
        }
    }
})

export const { reset, initializeOrder, increaseQty, decreaseQty , deleteItem, setCOD, setCouponCode, setAddress } = orderSlice.actions;
export default orderSlice.reducer;


type item ={
    productName: string
    productID: string
    image:{
        imageData: string
    }
    _id: string
    mrpPrice: number
    sellingPrice:number
    offerPrice:number
    gst:number
    averageReview: number
    productQuantity: number
}