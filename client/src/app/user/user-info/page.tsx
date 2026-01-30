"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FormControl, InputLabel, MenuItem, Select, TextField } from "@mui/material";
import { useSelector } from "react-redux";
import { useQuery } from "react-query";
import axios from "axios";
import { UserDatatype } from "@/types/types";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Modal from "@/components/Modal";
import useAuthModal from "@/hooks/useAuthModal";
import { RiImageAddFill } from "react-icons/ri";
import { GrClose } from "react-icons/gr";
import { FaUser } from "react-icons/fa";
import { decodeAndStoreUserData } from "@/utils/UserData";


const Page = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [image, setImage] = useState<string>();
  const [imageFile, setImageFile] = useState<File>();
  const [isEditable, setIsEditable] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const authModal = useAuthModal();
  const { user } = useSelector((state: any) => state.auth);

  // 🔹 Get token from Redux OR localStorage
  const userToken = useSelector((state: any) => state.auth.user) || (typeof window !== 'undefined' ? localStorage.getItem("token") : null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // 🔹 Fetch user data with proper token handling
  const { data: userData, isLoading, refetch } = useQuery<UserDatatype>(
    ["userData"],
    async () => {
      if (!userToken) throw new Error("No authentication token found");

      const res = await axios.get("/api/userData", {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      return res.data;
    },
    { refetchOnMount: true }
  );

  // 🔹 Update state once userData is available
  useEffect(() => {
    if (userData?.profilePhoto?.profilePicData) {
      setImage(userData.profilePhoto.profilePicData);
    }
  }, [userData]);

  const [selectedGender, setSelectedGender] = useState(userData?.gender || "Male");
  // 🔹 Initialize form after userData is available
  const { register, handleSubmit, setValue, control, watch, formState: { errors } } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      gender: "Male",
    },
  });

  useEffect(() => {
    if (userData) {
      setValue("firstName", userData.firstName);
      setValue("lastName", userData.lastName);
      setValue("gender", userData.gender || "Male");
    }
  }, [userData, setValue]);

  

  // 🔹 Handle form submission
  const onSubmit = async (data: any) => {
    const config = {
      headers: {
        Authorization: `Bearer ${user}`,
      },
    };
  
    try {
      const response = await axios.put('/api/userData/', { ...data, gender: selectedGender }, config);
      toast.success('Profile updated successfully!');
      setIsEditable(false);
      await refetch();
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };
  
  

  const handleUploadClick = async (e:any) => {
    const file = e.target.files[0];
    setImageFile(file);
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
    .then(async (base64Image: any) => {  
      setImage(base64Image);
    })
    .catch((error) => {
        console.log(error);
    });
};



  const handleChange = () => {
    setIsOpen(!isOpen)
  }

  const handleDeleteProfileClick = async () => {
    try {
      await axios.delete("/api/profilePics", {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      toast.success("Profile photo deleted successfully!");
      setIsDeleteOpen(false);
      setImage("");
      refetch();
    } catch (error) {
      toast.error("Error deleting profile photo");
    }
  };


  const handleAddProfileClick = () =>{
    setIsOpen(true)
  }

  const handleProfileSubmit = async (e: any) => {
    const res = await axios.post("/api/generateURL", {fileName: userData?.firstName + ' ' + userData?.lastName + '-' + userData?.email, fileType: imageFile?.type, key: "profiles"});
    const URL = res.data.URL;
    const putResponse = await axios.put(URL, imageFile).then( async (result) => {
      const finalURL = URL.split('?');
      const config = {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      };
      const response = await axios.post('/api/profilePics/', { profilePicData: finalURL[0] }, config);
      if(response.status == 201){
          toast.success('Profile Photo added successfully');
          setImage(finalURL[0]);
          setIsOpen(false);
          refetch();
      } else {
        toast.error("Internal Error");
        setIsOpen(false);
      }
    });
    
  }

  const handleDeleteButtonClick = () => {
    setIsDeleteOpen(true);
  }

  const handleDeleteChange = () => {
    setIsDeleteOpen(false);
  }

  
  const handleGenderSelect = (gender: string) => {
    setSelectedGender(gender);
  };

  const handleSendVerificationCode = async () => {
    try {
      const response = await axios.post("/api/sendVerificationCode", {
        email: user.email, // or the email you want to verify
      });
  
      toast.success("Verification code sent to your email.");
    } catch (error) {
      toast.error("Failed to send verification code.");
      console.error(error);
    }
  };
  
  
  return (
    <div>
      {isLoading && <div>Getting your account details.....</div>}
      {userData && (
       <div className="w-[100%] sm:w-[700px] md:w-[800px] lg:w-[900px] xl:w-[1000px] sm:mr-20 sm:ml-[-100px] flex flex-col items-center py-8">
        <div className="flex flex-col sm:mb-6 sm:ml-[-780px]">
          {userData.profilePhoto
          ? 
          <Image alt="user" src={userData.profilePhoto.profilePicData || ''} width={135} height={127} className="w-[135px] h-[127px] rounded-full object-cover " />
          :
          <Image alt="user" src="/images/profile_user.png" width={81} height={90} className="w-[81px] h-[90px] " onClick={handleAddProfileClick} />
          }
         
         </div>
        <Modal isOpen={isOpen} onChange={handleChange}>
              <p className="mt-2 ml-2">{userData.profilePhoto ? 'Edit Profile Photo' : 'Add a Profile Photo'}</p>
              <div className="flex">
                {image ? <div className='w-[100px] h-[100px] relative mt-5 ml-4 flex items-center justify-center border-[1px] border-[#808080]'>
                    <div className='overflow-hidden' >
                        <Image width={100} height={100} src={image} quality={40} className='h-[100px] w-[100px] object-contain ' alt='img' />
                    </div>
                        <button 
                          className='w-[25px] h-[25px] absolute top-[5px] right-[5px] bg-white flex items-center justify-center rounded-full cursor-pointer'
                          onClick={() => {
                            setImage('')
                        }}><GrClose /></button>
                  </div>: ''}
                <div className='w-[100px] h-[100px] cursor-pointer flex items-center justify-center mt-5 ml-4' >
                  {image ? '' :
                  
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
                }
              </div>
            </div>
            {image ? <button onClick={handleProfileSubmit} className='bg-primary px-4 py-1 rounded-full text-white text-[15px] ml-10 mt-5' type='submit'> Save </button>
                       : ''}     
          </Modal>

          <Modal isOpen={isDeleteOpen} onChange={handleDeleteChange}>
              <h1 className="mt-2">Are you sure you want to delete</h1><h1>Profile Photo?</h1>
              <button className='bg-primary px-4 py-1 rounded-full text-white text-[15px] ml-10 mt-5' onClick={() => {
                setIsDeleteOpen(false);
              }}>Cancel</button>
              <button onClick={handleDeleteProfileClick} className='bg-primary px-4 py-1 rounded-full text-white text-[15px] ml-10 mt-5'>Delete</button>

          </Modal>
         

          <div className="flex flex-col w-full px-4 mb-6">
    <label className="text-sm font-medium text-gray-700 mb-2">Gender</label>
    <div className="flex flex-col sm:flex-row gap-3">
      {["Female", "Male", "Non Binary"].map((gender) => (
        <button
          key={gender}
          onClick={() => handleGenderSelect(gender)}
          className={`px-4 py-2 border rounded-lg text-sm font-medium transition-all
            ${
              selectedGender === gender
                ? "bg-[#24423A] text-white"
                : "bg-white text-gray-700 border-gray-300"
            }
            hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500`}
        >
          {gender}
        </button>
      ))}
    </div>
  </div>

   {/* Form Fields */}
  <form onSubmit={handleSubmit(onSubmit)} className="w-full px-6 flex flex-col items-center">
    <div className="w-full flex flex-col sm:grid sm:grid-cols-2 gap-6">
      {/* First Name and Last Name */}
      <TextField
        label="First Name"
        variant="outlined"
        {...register('firstName', { required: 'First Name is required' })}
        error={!!errors.firstName}
        InputProps={{ readOnly: !isEditable }}
        disabled={!isEditable}
        helperText={errors.firstName?.message}
        defaultValue={userData.firstName}
        className="w-full"
      />
      <TextField
        label="Last Name"
        variant="outlined"
        {...register('lastName', { required: 'Last Name is required' })}
        error={!!errors.lastName}
        InputProps={{ readOnly: !isEditable }}
        disabled={!isEditable}
        helperText={errors.lastName?.message}
        defaultValue={userData.lastName}
        className="w-full"
      />

      {/* Phone Number and Birth Date */}
      <TextField
        label="Phone Number"
        variant="outlined"
        InputProps={{ readOnly: true }}
        disabled={!isEditable}
        defaultValue={userData.phone}
        className="w-full"
      />
      <TextField
        type="date"
        variant="outlined"
        InputProps={{ readOnly: !isEditable }}
        disabled={!isEditable}
        className="w-full"
      />

      {/* Email */}
      <div className="col-span-2">
        <TextField
          label="Email ID"
          variant="outlined"
          InputProps={{ readOnly: false }}
          disabled={!isEditable}
          defaultValue={userData.email}
          className="w-[100%] sm:w-[50%]"
        />
        <p className="text-sm text-gray-500 mt-2">
          Email is not verified.{' '}
          <span 
            className="text-red-500 cursor-pointer"
            onClick={handleSendVerificationCode}
          >
            Click here
          </span>{' '}
          to verify your email.
        </p>

      </div>
    </div>

    {/* Action Buttons */}
    <div className="mt-8">
      {!isEditable && (
        <button
          className="bg-[#24423A] py-2 px-6 rounded-full text-white text-lg"
          onClick={() => setIsEditable(true)}
        >
          Edit
        </button>
      )}
      {isEditable && (
        <button
          className="bg-[#24423A] py-2 px-6 rounded-full text-white text-lg"
          type="submit"
        >
          Save
        </button>
      )}
    </div>
  </form>
</div>
      )}
    </div>
  );
};

export default Page;
