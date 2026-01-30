import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import axios from "axios";

interface commentsProps {
  blogId: string;
  // userId: string;
}

interface Commenter {
  firstName: string;
  lastName: string;
}

interface Comment {
  date: string;
  comment: string;
  commenter: Commenter;
}

const Comments: React.FC<commentsProps> = ({ blogId }) => {
  const { user } = useSelector((state: any) => state.auth);

  const [comments, setComments] = useState<Comment[]>([]);
  const [visibleComments, setVisibleComments] = useState(2);
  const [newComment, setNewComment] = useState("");
  const [commenterName, setCommenterName] = useState("");

  const fetchComments = useCallback(async () => {
    const response = await fetch(`/api/blogs/getBlog/${blogId}`);
    const data = await response.json();

    if (data.blog.comments) {
      setComments(data.blog.comments.reverse());
    } else {
      console.log("Comments are not available");
    }
  }, [blogId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCommenterName(event.target.value);
  };

  const handleCommentChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setNewComment(event.target.value);
  };

  const handleCommentSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (commenterName.trim() === "") {
      toast.error("Please enter your name");
      return;
    }

    if (newComment.trim() === "") {
      toast.error("Comment is empty");
      return;
    }

    const [firstName, ...lastNameParts] = commenterName.trim().split(" ");
    const lastName = lastNameParts.join(" ");

    try {
      const response = await fetch(`/api/blogs/addComment/${blogId}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${user}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          comment: newComment,
          commenter: { firstName: firstName || "", lastName: lastName || "" },
        }),
      });

      if (response.ok) {
        setNewComment("");
        setCommenterName("");
        fetchComments();
        toast.success("Comment added successfully");
      } else {
        toast.error("Failed to add comment");
      }
    } catch (error) {
      toast.error("An error occurred while adding the comment");
      console.error(error);
    }
  };

  return (
    <div className=" w-full m-auto mt-5 bg-[#FFFFFF] rounded-md h-full sm:pb-5">
      <p className="text-[#24423A] font-semibold text-lg pt-3 ">Comments</p>

      {comments.slice(0, visibleComments).map((comment, index) => (
        <div key={index} className="p-4 my-2 bg-[#D8EFE5] rounded-md shadow-md">
          <div className="flex gap-5 items-center mb-2">
            <h2 className="text-lg font-semibold">
              {comment.commenter.toString()}
            </h2>
            <span className="text-sm text-gray-500">
              {new Date(comment.date).toLocaleDateString()}
            </span>
          </div>
          <p>{comment.comment}</p>
        </div>
      ))}
      <div>
        {visibleComments < comments.length && (
          <button
            className="text-sm opacity-70 "
            onClick={() => setVisibleComments(visibleComments + 5)}
          >
            Read More
          </button>
        )}
      </div>

      <div className="w-full flex flex-col  items-center justify-between gap-4 mt-5">
        <input
          type="text"
          placeholder="Enter Your Name"
          value={commenterName}
          onChange={handleNameChange}
          className="w-full h-10 rounded-md border border-gray-400 p-3 focus:outline-none focus:ring-2 focus:ring-[#24423A]"
        />
        <textarea
          placeholder="Enter Your Comment"
          value={newComment}
          className="w-full  h-40 rounded-md border border-gray-400 p-3 resize-none focus:outline-none focus:ring-2 focus:ring-[#24423A]"
          onChange={handleCommentChange}
        ></textarea>
        <div className="flex w-full flex-row-reverse">
          <button
            className="bg-[#24423A] text-white text-base font-bold px-7 py-4 rounded-md w-full sm:w-auto sm:px-10 sm:py-2"
            onClick={handleCommentSubmit}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Comments;
