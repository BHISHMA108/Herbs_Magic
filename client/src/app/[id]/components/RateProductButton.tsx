import React from 'react'
import axios from 'axios'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'
import Image from 'next/image'
import { LinearProgress, Rating, TextField } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { RiImageAddFill } from 'react-icons/ri'
import useAuthModal from '@/hooks/useAuthModal'

interface RateProductButtonProps {
  id: string
  productId: string
  refetch?: () => void
  productRefetch?: () => void
}

const RateProductButton: React.FC<RateProductButtonProps> = ({
  id,
  productId,
  refetch,
  productRefetch,
}) => {
  const [isOpen, setIsOpen] = React.useState(false)
  const [stars, setStars] = React.useState<number | null>(5)
  const [headline, setHeadline] = React.useState('')
  const [body, setBody] = React.useState('')
  const [userName, setUserName] = React.useState('')
  const [image, setImage] = React.useState<string[]>([])
  const [isLoading, setIsLoading] = React.useState(false)
  
  const { user } = useSelector((state: any) => state.auth)
  const authModal = useAuthModal()

  const toggleOpen = (value: boolean) => {
    setIsOpen(value)
  }

  const handleUploadClick = async (e: any) => {
    const file = e.target.files[0]

    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onloadend = () => {
        const base64Image = reader.result
        resolve(base64Image)
      }

      reader.onerror = () => {
        reject(reader.error)
      }

      reader.readAsDataURL(file)
    })
      .then((base64Image: any) => {
        setImage([base64Image, ...image])
      })
      .catch((error) => {
        console.log(error)
      })
  }
  
  const handleSubmit = async (e: any) => {
    setIsLoading(true)
    e.preventDefault()
    
    if (!userName.trim()) {
      toast.error('Please enter your name')
      setIsLoading(false)
      return
    }
    
    const config = {
      headers: {
        Authorization: `Bearer ${user}`,
      },
    }
    
    try {
      const requestData = {
        productReviewsId: id,
        review: body,
        image,
        headline,
        stars,
        product_id: productId,
        user_name: userName,
      }
      
      const response = await axios.post(
        '/api/addReview',
        requestData,
        config
      )
      
      if (response.status >= 200 && response.status < 300) {
        toast.success('Review added successfully')
        // Reset form fields
        setHeadline('')
        setBody('')
        setUserName('')
        setImage([])
        setStars(5)
        
        setIsLoading(false)
        toggleOpen(false)
        
        // Trigger refetches
        if (refetch) {
          refetch()
        }
        if (productRefetch) {
          productRefetch()
        }
      }
    } catch (error) {
      console.error('Error submitting review:', error)
      toast.error('Failed to submit review')
      setIsLoading(false)
    }
  }
  
  const handleAddReviewClick = () => {
    if (!user) {
      return authModal.onOpen()
    }
    toggleOpen(true)
  }
  
  // Required label component with asterisk
  const RequiredLabel = ({ label }: { label: string }) => (
    <div className="flex items-center">
      {label} <span className="text-red-500 ml-1">*</span>
    </div>
  );
  
  // If modal is open, prevent body scroll
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);
  
  return (
    <>
      <button
        className="drop-shadow-[0px_4px_4px_rgba(0,0,0,0.25)] py-4 px-8 my-3 bg-primary rounded-full font-medium text-[20px] tracking-[1px] text-white"
        onClick={handleAddReviewClick}
      >
        Rate Product
      </button>

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm px-4 z-[10000]  ">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl relative max-h-[70vh] md:max-h-[65vh] flex flex-col mt-20 md:mt-36">
            <div className="p-2 px-4 border-b sticky top-0 bg-white flex justify-between items-center rounded-t-lg z-10">
              <h2 className="text-xl font-medium">Add Review</h2>
              <div className="cursor-pointer hover:bg-gray-100 p-1 rounded-full transition-colors" onClick={() => toggleOpen(false)}>
                <CloseIcon />
              </div>
            </div>
            
            <div className="p-4 overflow-y-auto">
              {isLoading && <LinearProgress />}
              
              <form
                id="addReviewForm"
                className="flex flex-col gap-4 mt-2"
                onSubmit={handleSubmit}
              >
                {/* Rating */}
                <div className="flex items-center gap-3">
                  <div className="text-gray-700 font-medium">
                    Rating: <span className="text-red-500">*</span>
                  </div>
                  <Rating
                    name="rating"
                    defaultValue={5}
                    precision={0.5}
                    value={stars}
                    onChange={(e, newValue) => setStars(newValue)}
                  />
                </div>

                {/* Name field */}
                <TextField 
                  label={"Your Name"}
                  variant="outlined" 
                  fullWidth 
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  required
                  InputProps={{
                    style: { borderRadius: '0.5rem', padding: '2px' }
                  }}
                />
              
                {/* Title */}
                <TextField 
                  label={"Title of Review"}
                  variant="outlined" 
                  fullWidth 
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  required
                  InputProps={{
                    style: { borderRadius: '0.5rem', padding: '2px' }
                  }}
                />
                
                {/* Review */}
                <TextField 
                  label={"Write your Review"}
                  variant="outlined" 
                  fullWidth 
                  multiline 
                  rows={3} 
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  required
                  InputProps={{
                    style: { borderRadius: '0.5rem' }
                  }}
                />
                
                {/* Photos */}
                <div>
                  <label className="font-medium text-gray-700">Share Photos:</label>
                  <div className="flex flex-wrap gap-4 items-center mt-2">
                    {image &&
                      image.map((i, index) => (
                        <div
                          key={index}
                          className="w-[100px] h-[100px] relative flex items-center justify-center border border-gray-300 rounded-md overflow-hidden"
                        >
                          <div className="overflow-hidden">
                            <Image
                              width={100}
                              height={100}
                              src={i}
                              quality={40}
                              className="h-[100px] w-[100px] object-contain"
                              alt="img"
                            />
                          </div>
                          <button
                            type="button"
                            className="w-[25px] h-[25px] absolute top-[5px] right-[5px] bg-white flex items-center justify-center rounded-full cursor-pointer shadow-md hover:bg-gray-100 transition-colors"
                            onClick={() => {
                              setImage(
                                image.filter(
                                  (im) => im !== i
                                )
                              )
                            }}
                          >
                            <CloseIcon fontSize="small" />
                          </button>
                        </div>
                      ))}
                    <div className="w-[100px] h-[100px] cursor-pointer flex items-center justify-center">
                      <label className="border-dashed border border-gray-300 rounded-md py-[6px] px-[12px] flex items-center justify-center w-full h-full cursor-pointer hover:bg-gray-50 transition-colors">
                        <RiImageAddFill
                          size={40}
                          className="text-gray-500"
                        />

                        <input
                          accept="image/*"
                          id="contained-button-file"
                          multiple
                          type="file"
                          onChange={handleUploadClick}
                          className="hidden p-[5px] m-0"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            
            <div className="p-3 border-t sticky bottom-0 bg-white flex justify-between items-center rounded-b-lg gap-6 z-10 ">
              
              <button 
                type="submit" 
                form="addReviewForm"
                className="w-full px-4 py-3 bg-primary text-white rounded-lg font-medium uppercase hover:bg-primary/90 transition-colors"
              >
                Submit Review
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default RateProductButton
