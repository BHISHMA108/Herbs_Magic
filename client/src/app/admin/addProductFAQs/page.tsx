// 'use client'
// import { FormControl, FormHelperText, InputLabel, MenuItem, Select, Switch, TextField } from '@mui/material';
// import { Controller, set, useForm } from 'react-hook-form';
// import { useQuery } from 'react-query';
// import axios from 'axios';
// import { FAQItemType } from '@/types/types';
// import { useState } from 'react';
// import { ImCancelCircle } from "react-icons/im";
// import toast from 'react-hot-toast';

// export interface faq {
//     question: string,
//     answer: string
// }

// const Page = () => {
//     const [faqs, setFAQs] = useState<faq[]>([{question: '', answer: ''}]);
//     const { register, handleSubmit, reset, control, formState: { errors } } = useForm<FAQItemType>({
//         defaultValues: {
//           productName: '',
//         }
//       })

//       const {data: products, isLoading, refetch, isFetching} = useQuery<string[]>(['products'], async () => {
//         const response = await axios.get('/api/productNamesAll');
//         return response.data.products;
//       })


//     const handleQuestionChange = (event: any, index: number) => {
//         let { name, value } = event.target;
//         let onChangeValue = [...faqs];
//         onChangeValue[index].question = value;
//         setFAQs(onChangeValue);
//         console.log(faqs);
//     };

    
//     const handleAnswerChange = (event: any, index: number) => {
//         let { name, value } = event.target;
//         let onChangeValue = [...faqs];
//         onChangeValue[index].answer = value;
//         setFAQs(onChangeValue);
//     };

//     const handleAddFAQ = (e : any) => {
//         e.preventDefault();
//         setFAQs([...faqs, {question:'', answer:''}]);
//     }

//     const handleRemoveFAQ = (index: number) => {
//         const newArray = [...faqs];
//         newArray.splice(index, 1);
//         setFAQs(newArray);
//     }

//     const onSubmit = async (data: FAQItemType) => {
//         if(data.productName == ""){
//             toast.error("Product Name not selected.");
//             return;
//         } else {
//             const body = {productName: data.productName, faqs: faqs};
//             const response = await axios.post('/api/productFAQs', body);
//             if(response.status == 200){
//                 console.log(response.data);
//                 setFAQs([{question: '', answer: ''}]);
//                 var s = ''
//                 if(response.data.message.length > 50){
//                     s = '...';
//                 }
//                 toast.success(response.data.message.slice(0,50) + s);
//                 reset();
//             } else {
//                 toast.error('Internal Server Error!');
//             }
//         }
//         console.log(data.productName, faqs);
//     }
    
//     return (
//         <div className='text-center mb-10'>
//             <form action="" >
//             <div className=''>
//             <Controller
//                         name="productName"
//                         control={control}
//                         render={({ field, fieldState }) => {
//                             return (
//                                 <FormControl variant="filled">
//                                     <InputLabel id='productName'>Select Product Name</InputLabel>
//                                     <Select
//                                         labelId="productName"
//                                         label="productName"
//                                         error={!!errors.productName}
//                                         {...field}
//                                         className="w-[300px]"
//                                         placeholder='Select Product Name'
//                                     >
//                                         {products?.map((prod : string, index: number) => (
//                                             <MenuItem key={index} value={prod}>{prod}</MenuItem>
//                                         ))}
//                                     </Select>
//                                     {!!errors.productName ? (
//                                         <FormHelperText error>
//                                             {errors.productName?.message}
//                                         </FormHelperText>
//                                     ) : null}
//                                 </FormControl>
//                             )
//                         }}
//                     />
//             </div>

//             {/* FAQ Multiple Input Field */}
//             <div>
//                 {
//                     faqs.map((faq, index) => {
//                         return(
//                             <div className='relative my-5' key={index}>
//                                 <h1 className='text-primary font-[700]'>FAQ {index + 1}</h1>
//                                 <div className='flex justify-center relative'>
//                                     <TextField label='Frequently Asked Question' className='w-[60%]' name='question' value={faq.question} onChange={(event) => {handleQuestionChange(event, index)}} placeholder='Enter the Question' />
//                                     <ImCancelCircle size={20} onClick={() => handleRemoveFAQ(index)} className='absolute right-[10%]' />
//                                 </div>
//                                 <div className='my-2'></div>
//                                 <TextField label='Answer' multiline className='w-[60%]' minRows={3} name='answer' value={faq.answer} onChange={(event) => {handleAnswerChange(event, index)}} placeholder='Enter the Answer' />
//                                 {/* <button onClick={() => handleRemoveFAQ(index)} className='bg-primary px-4 py-2 rounded-[10px] text-white'></button> */}
//                             </div>
//                         )
//                     })
//                 }
//             </div>
//             <div>
//                 <button onClick={(e) => handleAddFAQ(e)} className='bg-bg-dark mt-2 px-4 py-2 rounded-[10px] border-primary border-[1px]'>Add FAQ</button>
//             </div>
//             <div className='mt-4'>
//                 <button type='submit' onClick={handleSubmit(onSubmit)} className='bg-primary w-[50%] text-white py-3 rounded-[10px] font-[600] text-[20px]'>SUBMIT</button>
//             </div>
//             </form>
//         </div>
//     )
// }

// export default Page;


"use client";
import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import { useQuery } from "react-query";
import axios from "axios";
import { FAQItemType } from "@/types/types";
import { useState } from "react";
import { ImCancelCircle } from "react-icons/im";
import toast from "react-hot-toast";

export interface faq {
  question: string;
  answer: string;
}

const Page = () => {
  const [faqs, setFAQs] = useState<faq[]>([{ question: "", answer: "" }]);
  const [showFAQs, setShowFAQs] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<FAQItemType>({
    defaultValues: {
      productName: "",
    },
  });

  const { data: products, isLoading } = useQuery<string[]>(
    ["products"],
    async () => {
      const response = await axios.get("/api/productNamesAll");
      return response.data.products;
    }
  );

  const { data: existingFAQs, refetch: refetchFAQs } = useQuery<faq[]>(
    ["existingFAQs"],
    async () => {
      const response = await axios.get("/api/faqs/getAllFAQs");
      return response.data.allFAQs;
    },
    {
      enabled: false,
    }
  );

  const handleQuestionChange = (event: any, index: number) => {
    let { value } = event.target;
    let updatedFAQs = [...faqs];
    updatedFAQs[index].question = value;
    setFAQs(updatedFAQs);
  };

  const handleAnswerChange = (event: any, index: number) => {
    let { value } = event.target;
    let updatedFAQs = [...faqs];
    updatedFAQs[index].answer = value;
    setFAQs(updatedFAQs);
  };

  const handleAddFAQ = (e: any) => {
    e.preventDefault();
    setFAQs([...faqs, { question: "", answer: "" }]);
  };

  const handleRemoveFAQ = (index: number) => {
    const newArray = [...faqs];
    newArray.splice(index, 1);
    setFAQs(newArray);
  };

  const onSubmit = async (data: FAQItemType) => {
    if (data.productName === "") {
      toast.error("Product Name not selected.");
      return;
    } else {
      const body = { productName: data.productName, faqs: faqs };
      const response = await axios.post("/api/productFAQs", body);
      if (response.status === 200) {
        setFAQs([{ question: "", answer: "" }]);
        toast.success(
          response.data.message.slice(0, 50) +
            (response.data.message.length > 50 ? "..." : "")
        );
        reset();
      } else {
        toast.error("Internal Server Error!");
      }
    }
  };

  const toggleShowFAQs = () => {
    if (!showFAQs) {
      refetchFAQs();
    }
    setShowFAQs(!showFAQs);
  };

  return (
    <div className="text-center mb-10">
      <form action="">
        <div className="">
          <Controller
            name="productName"
            control={control}
            render={({ field, fieldState }) => {
              return (
                <FormControl variant="filled">
                  <InputLabel id="productName">Select Product Name</InputLabel>
                  <Select
                    labelId="productName"
                    label="productName"
                    error={!!errors.productName}
                    {...field}
                    className="w-[300px]"
                    placeholder="Select Product Name"
                  >
                    {products?.map((prod: string, index: number) => (
                      <MenuItem key={index} value={prod}>
                        {prod}
                      </MenuItem>
                    ))}
                  </Select>
                  {!!errors.productName ? (
                    <FormHelperText error>
                      {errors.productName?.message}
                    </FormHelperText>
                  ) : null}
                </FormControl>
              );
            }}
          />
        </div>

        <div>
          {faqs.map((faq, index) => (
            <div className="relative my-5" key={index}>
              <h1 className="text-primary font-[700]">FAQ {index + 1}</h1>
              <div className="flex justify-center relative">
                <TextField
                  label="Frequently Asked Question"
                  className="w-[60%]"
                  name="question"
                  value={faq.question}
                  onChange={(event) => {
                    handleQuestionChange(event, index);
                  }}
                  placeholder="Enter the Question"
                />
                <ImCancelCircle
                  size={20}
                  onClick={() => handleRemoveFAQ(index)}
                  className="absolute right-[10%]"
                />
              </div>
              <div className="my-2"></div>
              <TextField
                label="Answer"
                multiline
                className="w-[60%]"
                minRows={3}
                name="answer"
                value={faq.answer}
                onChange={(event) => {
                  handleAnswerChange(event, index);
                }}
                placeholder="Enter the Answer"
              />
            </div>
          ))}
        </div>
        <div>
          <button
            onClick={(e) => handleAddFAQ(e)}
            className="bg-bg-dark mt-2 px-4 py-2 rounded-[10px] border-primary border-[1px]"
          >
            Add FAQ
          </button>
        </div>
        <div className="mt-4">
          <button
            type="submit"
            onClick={handleSubmit(onSubmit)}
            className="bg-primary md:w-[30%] w-[30%] text-white py-3 rounded-[10px] font-[600] text-[20px]"
          >
            SUBMIT
          </button>
        </div>
      </form>

      <div className="mt-4">
        <button
          onClick={toggleShowFAQs}
          className="bg-primary md:w-[30%] w-[50%] text-white py-3 rounded-[10px] font-[600]  text-[20px]"
        >
          {showFAQs ? "Hide Existing FAQs" : "Show Existing FAQs"}
        </button>
      </div>

      {showFAQs && (
        <div className="mt-10">
          <h2 className="text-primary font-[700] mb-4">Existing FAQs</h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2">No.</th>
                <th className="border p-2">Question</th>
                <th className="border p-2">Answer</th>
              </tr>
            </thead>
            <tbody>
              {existingFAQs?.map((faq, index) => (
                <tr key={index}>
                  <td className="border p-2">{index + 1}</td>
                  <td className="border p-2">{faq.question}</td>
                  <td className="border p-2">{faq.answer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Page;
