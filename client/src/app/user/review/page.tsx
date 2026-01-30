"use client";
import React from "react";
import { Rating, TextField } from '@mui/material'
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import axios from "axios";
import toast from "react-hot-toast";
import { useQuery } from "react-query";
import { FeedbackItemType } from "@/types/types";
import Modal from "@/components/Modal";
import { useState } from "react";


const Page = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useSelector((state: any) => state.auth);
  const { data: feedbacks, isLoading, isFetching, refetch } = useQuery<FeedbackItemType[]>(['feedbacks'],
  async () => {
    let res = await axios.get("/api/feedback", {
      headers: {
        Authorization: `Bearer ${user}`,
      }
    });
    // console.log(res.data.feedback);
    return res.data.feedback;
  }, {
  refetchOnMount: true
});

  const config = {
    headers: {
      Authorization: `Bearer ${user}`,
    },
  };
  const { register, handleSubmit, formState, control, reset } = useForm({
    defaultValues: {
      name: '',
      email: '',
      body: ''
    }
  })
  const [stars, setStars] = React.useState<number | null>(5);
  const { errors } = formState;

  const onSubmit = async (data: { name: string, email: string, body: string }, e : any) => {
    e.preventDefault();
    console.log({ stars, ...data }); 
    await axios.post('/api/feedback', { stars, ...data }, config).then((res) => {
      if(res.status == 201){
        toast.success('Feedback Posted Successfully');
        reset();
        setIsOpen(false);
      }
    }).catch((error) => {
      toast.error('Internal Server Error');
      console.log(error);
    });
  }

  return (
    <div className="flex flex-col flex-no-wrap justify-center gap-2 p-4 w-full mb-5">
      {/* Previous Feedback */}
      <p className="text-[20px] font-bold tracking-[0.6px] mt-1 mb-3 ml-5">
        Previous Feedbacks
      </p>
      <div className="  md:grid grid-cols-2  w-full ">
        {feedbacks &&
          feedbacks.map((feedback, index) => {
            return (
              <div key={index} className="m-1">
                <div className="bg-[rgb(234,238,175)] rounded-[10px] py-5 px-3">
                  <h1 className="flex items-center px-3 font-[700]">
                    Experience in Scaling:{" "}
                    <Rating
                      className="ml-5"
                      precision={0.5}
                      value={feedback.stars}
                      readOnly
                    />
                  </h1>
                  <h1 className="flex items-center px-3 font-[700] mt-3">
                    Comments Given:{" "}
                  </h1>
                  <p className="px-5">{feedback.body}</p>
                  <p className="opacity-50 text-[13px] text-right mt-3">
                    - {feedback.name}
                  </p>
                </div>
              </div>
            );
          })}
      </div>
      <div className="flex justify-between px-3">
        <button
          type="submit"
          onClick={() => {
            setIsOpen(true);
          }}
          className="mt-3 bg-[#24423A] px-7  text-white rounded-full py-2"
        >
          Give Feedback
        </button>
        <button
          type="submit"
          onClick={() => {
            setIsOpen(true);
          }}
          className="mt-3 px-7 underline rounded-full py-2"
        >
          Edit Feedback
        </button>
      </div>

      <Modal
        isOpen={isOpen}
        onChange={() => {
          setIsOpen(false);
        }}
      >
        <div className="my-5">
          <h2 className="text-primary text-[25px] font-medium w-full text-center">
            Give Feedback
          </h2>
          <div className="flex items-center justify-center">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col flex-no-wrap justify-center gap-2 p-4 w-full md:w-[85%]"
            >
              <TextField
                variant="filled"
                label="Name"
                placeholder="Enter your name here.."
                {...register("name", { required: "Name is required" })}
                error={!!errors.name}
                helperText={errors.name?.message}
              />
              <TextField
                variant="filled"
                label="Email"
                placeholder="Enter your email here.."
                {...register("email", { required: "Email is required" })}
                error={!!errors.email}
                helperText={errors.email?.message}
              />
              <div>Share your experience in scaling</div>
              <Rating
                precision={0.5}
                value={stars}
                onChange={(e, newValue) => setStars(newValue)}
              />
              <TextField
                variant="filled"
                multiline
                rows={4}
                placeholder="Add your comment here"
                label="Feedback"
                {...register("body", { required: "Review is required" })}
                error={!!errors.body}
                helperText={errors.body?.message}
              />
              <div className="flex justify-between  px-9 mt-4 md:justify-center md:gap-20">
                <button className="cursor-pointer border-solid border-[1px] border-[] px-7 py-3 rounded-full">
                  Cancel
                </button>
                <button
                  className="px-7 py-3 cursor-pointer bg-primary text-white rounded-full"
                  type="submit"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Page;
