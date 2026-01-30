export const MRPConverter =  (price:any, gst:any)=>{
    price = Number(price)
    gst  = Number(gst)
    // console.log(price/)
    let newPrice =  Number(Math.round((price/(1+(0.01* Number(gst))))))
    return  newPrice
}