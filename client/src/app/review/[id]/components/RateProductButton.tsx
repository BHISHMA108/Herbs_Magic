import Modal from '@/components/Modal'
import { LinearProgress, Rating, TextField } from '@mui/material'
import React, { FormEventHandler } from 'react'
import { TbCameraPlus } from 'react-icons/tb'
import {GrClose} from 'react-icons/gr'
import Image from 'next/image'
import { RiImageAddFill } from "react-icons/ri";
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import axios from 'axios'
import useAuthModal from '@/hooks/useAuthModal'
interface RateProductButtonProps{
    id:string
    productId: string
    refetch: ()=>void
    productRefetch : ()=> void
}
const RateProductButton:React.FC<RateProductButtonProps> = ({id, productId , refetch, productRefetch}) => {
    const [isOpen, setIsOpen] = React.useState(false)
    const [stars, setStars] = React.useState<number | null>(5);
    const [headline, setHeadline] = React.useState('')
    const [body, setBody] = React.useState('');
    const [image, setImage] = React.useState<string[]>([]);
    const [isLoading, setIsLoading] = React.useState(false)
    const handleChange = () => {
        setIsOpen(!isOpen)
    }

    const handleUploadClick = async (e:any) => {
        const file = e.target.files[0];

        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onloadend = () => {
                const base64Image = reader.result;
                resolve(base64Image);
            };

            reader.onerror = () => {
                reject(reader.error);
            };

            reader.readAsDataURL(file);
        })
            .then((base64Image: any) => {
                setImage([base64Image, ...image])
            })
            .catch((error) => {
                console.log(error);
            });
    };

    const {user} = useSelector((state:any)=> state.auth)
    const authModal = useAuthModal()
    const handleSubmit = async (e: any) => {
        setIsLoading(true)
        e.preventDefault();
        const config = {
            headers: {
                Authorization: `Bearer ${user}`,
            }    
        };
        console.log( { productReviewsId: id, review: body, image, headline, stars, product_id: productId })
        const response = await axios.post('/api/addReview/', { productReviewsId: id, review: body, image, headline, stars, product_id: productId }, config)
        if(response.status ===200){
            toast.success('Review added successfully')
            setIsLoading(false)
            setIsOpen(false);
            refetch()
            productRefetch()
        }
    }
    const handleAddReviewClick =()=>{
        if(!user){
            return authModal.onOpen()
        }
        setIsOpen(true)
    }
    return (
        <>
            <button className='drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] py-4 px-8 my-3 bg-primary rounded-full font-medium text-[20px] tracking-[1px] text-white' onClick={handleAddReviewClick}>Rate Product</button>

            <Modal isOpen={isOpen} onChange={handleChange}>
                <div className='flex flex-col gap-2'>
                    {/* Add review header */}
                    <div className='text-[#24423A] text-[20px] font-bold'>ADD REVIEW</div>

                    <div className='h-[4px]'>
                        {isLoading && <LinearProgress/>}
                    </div>

                    <form className='flex flex-col gap-3' onSubmit={handleSubmit}>
                        {/* Rating */}
                        <div className='mt-8 flex gap-3'>
                            <div className='text-[#24423A] text-[18px] font-medium'>Rating: </div>
                            <Rating name="half-rating" defaultValue={4.5} precision={0.5} value={stars} onChange={(e, newValue) => setStars(newValue)} />
                        </div>

                        <div className='flex flex-col gap-2'>
                            {/* Title */}
                            <TextField size='small' variant='filled' label='Title of Review' placeholder='Enter your title here...' value={headline} onChange={(e) => setHeadline(e.target.value)} />
                            {/* Review */}
                            <TextField size='small' variant='filled' label='Write your Review' placeholder='Enter your review here....' multiline minRows={3} value={body} onChange={(e) => setBody(e.target.value)} />
                            {/* Photos */}
                            <label className='text-[#24423A] text-[18px] font-medium'> Share Photos:</label>
                            <div className='flex flex-wrap gap-4 items-center'>
                                {image && image.map((i, index) => (
                                    <div key={index} className='w-[100px] h-[100px] relative flex items-center justify-center border-[1px] border-[#808080]'>
                                        <div className='overflow-hidden' >
                                            <Image width={100 } height={100} src={i} quality={40} className='h-[100px] w-[100px] object-contain ' alt='img' />

                                        </div>
                                            <button 
                                             className='w-[25px] h-[25px] absolute top-[5px] right-[5px] bg-white flex items-center justify-center rounded-full cursor-pointer'
                                             onClick={() => {
                                                setImage(image.filter((im) => im !== i))
                                            }}><GrClose /></button>
                                    </div>))}
                                <div 
                                    className='w-[100px] h-[100px] cursor-pointer flex items-center justify-center'
                                >
                                    <label className='border-dashed border-[1px]  py-[6px] px-[12px] flex items-center justify-center w-full h-full border-primary cursor-pointer' >

                                        <RiImageAddFill size={40} color='#24423A'/>

                                        <input
                                            accept="image/*"
                                            id="contained-button-file"
                                            multiple
                                            type="file"
                                            onChange={handleUploadClick}
                                            className='hidden p-[5px] m-0'
                                        />
                                    </label>
                                </div>
                            </div>
                            <div className='flex justify-center mt-4'>
                            <button className='bg-primary px-8 py-4 rounded-full text-white text-[20px] font-semibold' type='submit'> Submit Review</button>
                            </div>
                        </div>
                    </form>
                </div>
            </Modal>
        </>
    )
}

export default RateProductButton