import { Addresstype } from "@/types/types";
import { TextField } from "@mui/material";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import CloseIcon from '@mui/icons-material/Close';

interface AddAddressProps {
  refetch: () => void
  toggleOpen: (value: boolean) => void
  editMode?: boolean
  addressData?: Addresstype | null
  setAddressId: (id: string) => void
  onSubmit: (address: Addresstype, isEdit: boolean) => Promise<void>
}

// Custom label component with required asterisk
const RequiredLabel = ({ label }: { label: string }) => (
  <div className="flex items-center">
    {label} <span className="text-red-500 ml-1">*</span>
  </div>
);

const AddAddress: React.FC<AddAddressProps> = ({ 
  refetch, 
  toggleOpen, 
  editMode = false, 
  addressData = null, 
  setAddressId,
  onSubmit
}) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user } = useSelector((state: any) => state.auth);

  const {
    handleSubmit,
    control,
    formState: { errors, isValid },
    reset
  } = useForm<Addresstype>({
    mode: 'onChange',
    defaultValues: {
      Name: '',
      Phone: '',
      Pincode: '',
      Landmark: '',
      Address: '',
      Locality: '',
      AddrType: 'Home',
      defaultAddress: false
    }
  });

  useEffect(() => {
    if (editMode && addressData) {
      reset({
        _id: addressData._id,
        Name: addressData.Name,
        Phone: addressData.Phone,
        Pincode: addressData.Pincode,
        Landmark: addressData.Landmark,
        Address: addressData.Address,
        Locality: addressData.Locality,
        AddrType: addressData.AddrType,
        defaultAddress: addressData.defaultAddress
      });
    }
  }, [editMode, addressData, reset]);

  const validationRules = {
    Name: { 
      required: "Name is required",
      minLength: { value: 3, message: "Name must be at least 3 characters" }
    },
    Phone: { 
      required: "Phone is required",
      pattern: {
        value: /^[0-9]{10}$/,
        message: "Please enter a valid 10-digit phone number"
      }
    },
    Pincode: {
      required: "Pincode is required",
      pattern: {
        value: /^[0-9]{6}$/,
        message: "Please enter a valid 6-digit pincode"
      }
    },
    Address: { 
      required: "Address is required",
      minLength: { value: 10, message: "Address must be at least 10 characters" }
    },
    Locality: { 
      required: "Locality is required",
      minLength: { value: 3, message: "Locality must be at least 3 characters" }
    }
  };

  const handleFormSubmit = async (data: Addresstype) => {
    try {
      await onSubmit(data, editMode);
      toast.success(editMode ? "Address updated successfully!" : "Address added successfully!");
      toggleOpen(false);
      refetch();
    } catch (error: any) {
      console.error('Submission error:', error);
      toast.error(error.response?.data?.message || error.message || "Failed to save address. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 px-4 z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl relative max-h-[90vh] flex flex-col">
        <div className="p-4 border-b sticky top-0 bg-white flex justify-between items-center rounded-t-lg">
          <h2 className="text-xl font-medium">{editMode ? "Edit Address" : "Add New Address"}</h2>
          <div className="cursor-pointer" onClick={() => toggleOpen(false)}>
            <CloseIcon />
          </div>
        </div>
        
        <div className="p-4 overflow-y-auto">
          <form id="addAddressForm" className="flex flex-col gap-4" onSubmit={handleSubmit(handleFormSubmit)}>
            <Controller
              name="Name"
              control={control}
              rules={validationRules.Name}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={<RequiredLabel label="Full Name" />}
                  fullWidth
                  variant="outlined"
                  InputProps={{
                    style: { borderRadius: '0.5rem', padding: '0.5rem' }
                  }}
                  error={!!errors.Name}
                  helperText={errors.Name?.message}
                />
              )}
            />

            <Controller
              name="Phone"
              control={control}
              rules={validationRules.Phone}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={<RequiredLabel label="Mobile Number" />}
                  fullWidth
                  variant="outlined"
                  InputProps={{
                    style: { borderRadius: '0.5rem', padding: '0.5rem' }
                  }}
                  error={!!errors.Phone}
                  helperText={errors.Phone?.message}
                />
              )}
            />

            <div className="grid grid-cols-2 gap-3">
              <Controller
                name="Pincode"
                control={control}
                rules={validationRules.Pincode}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={<RequiredLabel label="Pincode" />}
                    fullWidth
                    variant="outlined"
                    InputProps={{
                      style: { borderRadius: '0.5rem', padding: '0.5rem' }
                    }}
                    error={!!errors.Pincode}
                    helperText={errors.Pincode?.message}
                  />
                )}
              />

              <Controller
                name="Locality"
                control={control}
                rules={validationRules.Locality}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label={<RequiredLabel label="Locality" />}
                    fullWidth
                    variant="outlined"
                    InputProps={{
                      style: { borderRadius: '0.5rem', padding: '0.5rem' }
                    }}
                    error={!!errors.Locality}
                    helperText={errors.Locality?.message}
                  />
                )}
              />
            </div>

            <Controller
              name="Address"
              control={control}
              rules={validationRules.Address}
              render={({ field }) => (
                <TextField
                  {...field}
                  label={<RequiredLabel label="Full Address" />}
                  fullWidth
                  multiline
                  rows={3}
                  variant="outlined"
                  InputProps={{
                    style: { borderRadius: '0.5rem' }
                  }}
                  error={!!errors.Address}
                  helperText={errors.Address?.message}
                />
              )}
            />

            <Controller
              name="Landmark"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Landmark (Optional)"
                  fullWidth
                  variant="outlined"
                  InputProps={{
                    style: { borderRadius: '0.5rem', padding: '0.5rem' }
                  }}
                />
              )}
            />

            <div>
              <label className="block text-sm font-medium mb-2">Address Type</label>
              <Controller
                name="AddrType"
                control={control}
                render={({ field }) => (
                  <RadioGroup row {...field}>
                    <FormControlLabel value="personal" control={<Radio />} label="Personal" />
                    <FormControlLabel value="work" control={<Radio />} label="Work" />
                  </RadioGroup>
                )}
              />
            </div>
          </form>
        </div>

        <div className="p-3 border-t sticky top-0 bg-white flex justify-between items-center rounded-b-lg gap-6">
          <button 
            type="button" 
            onClick={() => toggleOpen(false)} 
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-800 font-medium uppercase"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            className={`w-full px-4 py-3 rounded-lg font-medium uppercase ${
              isValid ? 'bg-primary text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            form="addAddressForm"
            disabled={!isValid}
          >
            {editMode ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddAddress;