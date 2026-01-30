import { Addresstype } from '@/types/types';
import { TextField } from '@mui/material'
import axios from 'axios';
import { useRouter } from 'next/navigation';
import React from 'react'
import { Controller, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {AxiosError}  from 'axios'
import toast from 'react-hot-toast';
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
interface UpdateAddressProps{
  refetch: ()=> void
  toggleOpen: (value:boolean)=> void
  address: Addresstype
}
const UpdateAddress:React.FC<UpdateAddressProps> = ({refetch, toggleOpen, address}) => {
    const dispatch = useDispatch();
    const router = useRouter()
    const {user} = useSelector((state:any)=> state.auth)

    const {
        handleSubmit,
        control,
        formState: { errors },
    } = useForm();

    const onSubmit =  async (data:any)=>{
        const config = {
            headers: {
               Authorization: `Bearer ${user}`,
            },
         };
        try{
            const response = await axios.put('/api/updateAddress', {addressId: address._id,...data},config)
            toast.success('Address updated successfully!')
        }catch(error : any){
           if(error.response){
            toast.error(error.response.data.message)
           }else{
            toast.error(error.message)
           }
        }
        toggleOpen(false)
        refetch()
    }
    const handleCancel = ()=>{
       toggleOpen(false)
    }
    return (
        <div className='flex flex-col gap-2 '>
            <div className='text-center py-3 text-[20px] font-semibold text-primary'>UPDATE ADDRESS</div>
            <form className='flex flex-col gap-2' onSubmit={handleSubmit(onSubmit)}>
                <Controller
                    name="Name"
                    control={control}
                    defaultValue={address.Name}
                    rules={{ required: "Name is required" }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            size='small'
                            label="Name"
                            error={!!errors.Name}
                            variant='filled'
                            helperText={errors.Name? String(errors.Name?.message): null}
                        />
                    )}
                />

                <Controller
                    name="Phone"
                    control={control}
                    defaultValue={address.Phone}
                    rules={{ required: "Phone is required" }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            size='small'
                            variant='filled'
                            label="10-digit mobile number"
                            error={!!errors.Phone}
                            helperText={errors.Phone? String(errors.Phone?.message): null}

                        />
                    )}
                />
                <div className='grid grid-cols-2 gap-2'>


                    <Controller
                        name="Pincode"
                        control={control}
                        defaultValue={address.Pincode}
                        rules={{ required: "Pincode is required" }}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                size='small'
                                variant='filled'
                                label="Pincode"
                                error={!!errors.Pincode}
                                helperText={errors.Pincode? String(errors.Pincode?.message): null}
                            />
                        )}
                    />
                    <Controller
                        name="Locality"
                        control={control}
                        defaultValue={address.Locality}
                        rules={{ required: "Locality is required" }}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                size='small'
                                variant='filled'
                                label="Locality"
                                error={!!errors.Locality}
                                helperText={errors.Locality? String(errors.Locality?.message): null}
                            />
                        )}
                    />
                </div>
                <div className="full-address">
                    <Controller
                        name="Address"
                        control={control}
                        defaultValue={address.Address}
                        rules={{ required: "Address is required" }}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                size='small'
                                variant='filled'
                                label="Address (Area and Street)"
                                error={!!errors.Address}
                                helperText={errors.Address? String(errors.Address?.message): null}
                                fullWidth
                                multiline
                                rows={3}
                            />
                        )}
                    />
                </div>
                <Controller
                    name="City"
                    control={control}
                    // defaultValue={address.City}
                    rules={{ required: "City or District is required" }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            size='small'
                            variant='filled'
                            label="City/District/Town"
                            error={!!errors.City}
                            helperText={errors.City? String(errors.City?.message): null}
                        />
                    )}
                />

                <Controller
                    name="State"
                    control={control}
                    // defaultValue={address.State}
                    rules={{ required: "State is required" }}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            size='small'
                            variant='filled'
                            label="State"
                            error={!!errors.State}
                            helperText={errors.State? String(errors.State?.message): null}
                        />
                    )}
                />

                <div className='grid grid-cols-2 gap-2'>
                    <Controller
                        name="Landmark"
                        control={control}
                        defaultValue={address.Landmark}
                        //    rules={{ required: "State is required" }}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                size='small'
                                variant='filled'
                                label="Landmark (Optional)"
                                error={!!errors.Landmark}
                                helperText={errors.State? String(errors.State?.message): null}
                            />
                        )}
                    />

                    <Controller
                        name="AlternatePhone"
                        control={control}
                        // defaultValue={address.AlternatePhone}
                        //    rules={{ required: "State is required" }}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                size='small'
                                variant='filled'
                                label="Alternate Phone (Optional)"
                                error={!!errors.AlternatePhone}
                                helperText={errors.AlternatePhone? String(errors.AlternatePhone?.message): null}
                            />
                        )}
                    />
                </div>
                <Controller
        name="AddrType"
        control={control}
        defaultValue={address.AddrType} // Set the default value based on your requirements
        render={({ field }) => (
          <RadioGroup row {...field}>
            <FormControlLabel
              value="personal"
              control={<Radio />}
              label="Personal Address"
            />
            <FormControlLabel
              value="work"
              control={<Radio />}
              label="Work Address"
            />
          </RadioGroup>
        )}
      />
          
                <div className='flex justify-between mx-10 mt-3'>
                    <button className='px-7 py-2 text-[#FFF8F8]  bg-primary rounded-[10px]' type='submit'>Submit</button>
                    <button className='bg-[#CBE0DA] text-primary rounded-[10px] px-7 py-2' onClick={handleCancel}>Cancel</button>
                </div>


            </form>
        </div>
    )
}

export default UpdateAddress