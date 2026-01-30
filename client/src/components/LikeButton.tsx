import useAuthModal from '@/hooks/useAuthModal'
import { addToWishList, removeFromWishList, getWishList } from '@/redux/Features/wishlist/wishlistSlice'
import { AppDispatch } from '@/redux/store'
import React from 'react'
import toast from 'react-hot-toast'
import { AiFillHeart, AiOutlineHeart } from 'react-icons/ai'
import { useDispatch, useSelector } from 'react-redux'
import { twMerge } from 'tailwind-merge'


interface LikeButtonProps {
    id: string
    productID: string
    extraFunc?: () => void
    isRefetching?: boolean
    className?: string
    size?: number
}
const LikeButton: React.FC<LikeButtonProps> = ({ id, productID, extraFunc, isRefetching, className, size = 22 }) => {
    const [isWishlisted, setIsWishlisted] = React.useState(false)
    const { wishlist, isLoading } = useSelector((state: any) => state.wishlist)
    const { user, isLoading: userLoading } = useSelector((state: any) => state.auth)
    const authModal = useAuthModal()
    const dispatch = useDispatch<AppDispatch>()
    React.useEffect(() => {
        if (wishlist.includes(id)) {
            setIsWishlisted(true)
        } else {
            setIsWishlisted(false)
        }
    }, [wishlist, id])
    const Icon = isWishlisted ? AiFillHeart : AiOutlineHeart
    const handleWishlist = async (event: React.MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        if (!user) {
            return authModal.onOpen()
        }
        if (isWishlisted) {
            await dispatch(removeFromWishList({ productID: productID }))
            toast.success('Removed from Wishlist!')
            setIsWishlisted(false)
            if (extraFunc) {
                extraFunc()
            }
        } else {
            await dispatch(addToWishList({ productID: productID }))
            toast.success('Added to Wishlist!')
            setIsWishlisted(true)
            if (typeof window !== 'undefined' && window.fbq) {
                window.fbq('track', 'AddToWishlist', {
                    content_ids: [productID], // Use productID as content_id
                    content_type: 'product',
                });
            }

            if (typeof window !== 'undefined' && window.gtag) {
                window.gtag('event', 'AddToWishlist', {
                    items: [
                        {
                            content_ids: [productID], // Use productID as content_id
                            content_type: 'product',
                        },
                    ],
                });
            }
        }

    }
    return (
        <button onClick={handleWishlist} className={twMerge(`hover:opacity-75 transition`, className)} disabled={isLoading || userLoading || isRefetching}>
            <Icon color={isWishlisted ? "#D50300" : '#000'} size={size} />
        </button>
    )
}

export default LikeButton