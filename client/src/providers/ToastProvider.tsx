"use client"
import {Toaster} from 'react-hot-toast'

const ToastProvider = ()=>{
    return (
        <Toaster
          toastOptions={{
            style:{
                zIndex: 1000000,
                background:'#333',
                color:'#fff'
            }
          }}
        />
    )
}

export default ToastProvider