"use client";

import React, { useState } from "react";
import { Rating } from "@mui/material";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import axios from "axios";
import toast from "react-hot-toast";
import { useQuery } from "react-query";
import Modal from "../../components/Modal";
import { FeedbackItemType } from "../../types/types";
import { jwtDecode } from "jwt-decode";

const Page = () => {
  const { user } = useSelector((state: any) => state.auth);
  const [isOpen, setIsOpen] = useState(false);
  const [stars, setStars] = useState<number | null>(5);
  const [editMode, setEditMode] = useState(false);
  const [editingFeedbackId, setEditingFeedbackId] = useState<string | null>(null);
  const [expandedFeedback, setExpandedFeedback] = useState<FeedbackItemType | null>(null);

  let userId = "local-user";

  if (user) {
    try {
      const decoded: any = jwtDecode(user);
      userId = decoded?.id || "local-user";
    } catch (err) {
      console.error("JWT decode error:", err);
    }
  }

  const { data: feedbacks, refetch } = useQuery<FeedbackItemType[]>(
    ["feedbacks"],
    async () => {
      const res = await axios.get("/api/feedback", {
        headers: { Authorization: `Bearer ${user}` },
      });
      return res.data.feedback;
    },
    { refetchOnMount: true, enabled: !!user }
  );

  const { register, handleSubmit, formState, reset, setValue } = useForm({
    defaultValues: { name: "", email: "", body: "" },
  });
  const { errors } = formState;

  const onSubmit = async (data: { name: string; email: string; body: string }) => {
    try {
      if (editMode && editingFeedbackId) {
        const res = await axios.put(
          "/api/feedback",
          {
            feedbackId: editingFeedbackId,
            name: data.name,
            email: data.email,
            body: data.body,
            stars: stars || 0,
          },
          {
            headers: { Authorization: `Bearer ${user}` },
          }
        );

        if (res.status === 200) {
          toast.success("Feedback updated successfully");
          refetch();
        }
      } else {
        const res = await axios.post(
          "/api/feedback",
          { stars, ...data },
          {
            headers: { Authorization: `Bearer ${user}` },
          }
        );

        if (res.status === 201) {
          toast.success("Feedback posted successfully");
          refetch();
        }
      }
    } catch (error) {
      toast.error("Something went wrong. Try again.");
      console.error(error);
    } finally {
      reset();
      setIsOpen(false);
      setEditMode(false);
      setEditingFeedbackId(null);
    }
  };

  const handleEdit = (feedback: FeedbackItemType) => {
    setValue("name", feedback.name);
    setValue("email", feedback.email);
    setValue("body", feedback.body);
    setStars(feedback.stars);
    setEditMode(true);
    setEditingFeedbackId(feedback._id);
    setIsOpen(true);
  };

  return (
    <div className="w-full min-h-screen bg-white flex items-start justify-center p-4">
      <div className="w-full max-w-6xl flex flex-col gap-6">
        <p className="text-[24px] text-center font-bold tracking-wide">Feedback:</p>

        <div className="flex justify-center flex-col gap-3 items-center">
          <button
            onClick={() => setIsOpen(true)}
            className="bg-[#24423A] text-white rounded-full px-7 py-2 w-fit"
          >
            Give Feedback
          </button>
        </div>

        {/* Feedback Form Modal */}
        <Modal isOpen={isOpen} onChange={() => setIsOpen(false)}>
          <div className="my-5">
            <h2 className="text-primary text-[25px] font-medium w-full text-center">
              {editMode ? "Edit Feedback" : "New Feedback"}
            </h2>
            <div className="flex rounded-2xl shadow-lg border-[3px] border-gray-400 items-center justify-center">
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-4 w-full md:w-[100%] p-6 bg-white rounded-xl"
              >
                <div>
                  <label className="block text-gray-800 font-semibold mb-1">Name:</label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    className="w-full border-2 border-gray-400 p-2 rounded-md bg-green-100 focus:outline-none"
                    placeholder="Enter your name"
                  />
                  {errors.name && <p className="text-red-600 text-sm">{errors.name.message}</p>}
                </div>

                <div>
                  <label className="block text-gray-800 font-semibold mb-1">Email:</label>
                  <input
                    {...register("email", { required: "Email is required" })}
                    className="w-full border-2 border-gray-400 p-2 rounded-md bg-green-100 focus:outline-none"
                    placeholder="Enter your email"
                  />
                  {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}
                </div>

                <div>
                  <p className="font-semibold text-gray-800 mb-1">Share your experience in scaling</p>
                  <Rating
                    precision={1}
                    value={stars}
                    onChange={(e, newValue) => setStars(newValue)}
                  />
                </div>

                <div>
                  <textarea
                    {...register("body", { required: "Review is required" })}
                    placeholder="Add your comments...."
                    rows={4}
                    className="w-full p-3 rounded-md border-2 border-gray-400 bg-yellow-100 focus:outline-none"
                  />
                  {errors.body && <p className="text-red-600 text-sm">{errors.body.message}</p>}
                </div>

                <div className="flex justify-between mt-4 px-2 md:px-10">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="text-green-800 font-semibold hover:underline"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="text-white font-semibold bg-[#24423A] px-5 py-2 rounded-full hover:scale-105 transition-transform duration-300"
                  >
                    {editMode ? "Update" : "Submit"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </Modal>

        {/* Expanded Feedback Modal */}
        {expandedFeedback && (
          <Modal isOpen={true} onChange={() => setExpandedFeedback(null)}>
            <div className="p-6 bg-white rounded-xl max-w-lg mx-auto">
              <h2 className="text-lg font-bold mb-4">Full Feedback from {expandedFeedback.name}</h2>
              <p className="text-base whitespace-pre-line break-words">{expandedFeedback.body}</p>
            </div>
          </Modal>
        )}

        {/* Feedback Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-center">
          {(feedbacks || []).map((feedback, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.2)] transition-shadow duration-300 p-8 w-full min-h-[200px]"
            >
              <h1 className="text-lg font-bold mb-3 flex items-center">
                Experience in scaling:
                <Rating className="ml-3" precision={0.5} value={feedback.stars} readOnly />
              </h1>

              <p className="font-bold mt-4 mb-1">Comments Given:</p>
              <p className="text-base text-gray-700 break-words whitespace-pre-line line-clamp-2">
                {feedback.body}
              </p>

              {/* Show "Read more" if body is long */}
              {feedback.body.length > 150 && (
                <button
                  onClick={() => setExpandedFeedback(feedback)}
                  className="text-blue-600 text-sm underline mt-1"
                >
                  Read more
                </button>
              )}

              <p className="opacity-50 text-sm text-right mt-2">- {feedback.name}</p>

              <button
                onClick={() => handleEdit(feedback)}
                className="text-green-800 mt-4 underline text-sm"
              >
                Edit
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;
