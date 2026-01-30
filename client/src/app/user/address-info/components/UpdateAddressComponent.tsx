import { Addresstype } from '@/types/types'
import React from 'react'
import Modal from "@/components/Modal";
import UpdateAddress from "./UpdateAddress";
import axios from 'axios';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { Radio } from '@mui/material';

interface UpdateAddressComponentProps {
  address: Addresstype
  refetch: () => void
}
const UpdateAddressComponent: React.FC<UpdateAddressComponentProps> = ({ address, refetch }) => {
  const [isUpdateAddressOpen, setIsUpdateAddressOpen] = React.useState(false)
  const { user } = useSelector((state: any) => state.auth)


  const handleRemove = async () => {

    try {
      const response = await axios.delete('/api/deleteAddress', {
        headers: {
          Authorization: `Bearer ${user}`
        },
        data: { _id: address._id }
      })
      toast.success('Address Removed successfully!')
    } catch (error: any) {
      if (error.response) {
        toast.error(error.response.data.message)
      } else {
        toast.error(error.message)
      }
    }
    refetch()
  }

  return (
    <div>
      <div className="flex flex-col flex-no-wrap justify-center items-start  p-4 bg-[#EAEEAF] rounded-[15px]" >
        <p className='w-full'>
          {address.Name}  {address.Pincode} <br />
          {address.Phone} <br />
          {address.Address},
          {address.Locality},
          {/* {address.City} , {address.State}, */}
          {address.AddrType}
        </p>
        <div className="flex flex-row flex-no-wrap justify-between items-center w-full">
          <button className="text-primary text-[13px] font-semibold my-5 tracking-[0.6px]" onClick={handleRemove} >
            Remove
          </button>
          <button className="text-white text-[13px] font-semibold my-2 bg-primary px-7 py-2 rounded-full" onClick={() => setIsUpdateAddressOpen(true)} >
            EDIT
          </button>
        </div>
      </div>

      <Modal isOpen={isUpdateAddressOpen} onChange={() => setIsUpdateAddressOpen(!isUpdateAddressOpen)}>
        <UpdateAddress address={address} refetch={refetch} toggleOpen={setIsUpdateAddressOpen} />
      </Modal>
    </div>
  )
}

export default UpdateAddressComponent