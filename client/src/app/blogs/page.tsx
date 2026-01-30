"use client";
import React, { useState, useEffect } from "react";
import Banner from "../(site)/components/Banner";
// Import React Query for data fetching and caching
import { useQuery } from "react-query";
import Image from "next/image";
import CategoryCircle from "./CategoryCircle";
import { blogtype } from "@/types/types"; // Type definition for blog data
import pic from "../../../public/images/category-image.png"; // Static image import (currently unused)
import { useRouter } from "next/navigation"; // Next.js hook for navigation
import axios from "axios"; // HTTP client for API requests
import { CategoryType } from "@/types/types"; // Type definition for category data
import { FaRegHeart, FaHeart } from "react-icons/fa"; // Heart icons for like button
import Pagination from "./Pagination"; // Pagination component (currently commented out in JSX)
import Modal from "@/components/Modal"; // Reusable modal component
// Import React Hook Form for managing form state and validation
import { Controller, FormProvider, useForm } from "react-hook-form";
import { Button, TextField } from "@mui/material"; // Material UI components
import toast from "react-hot-toast"; // Library for displaying notifications

// Import Redux hooks and actions for managing like state globally
import { useDispatch, useSelector } from 'react-redux';
import { toggleLike, selectAllLikes } from '@/redux/Features/likes/likesSlice';

// Interface defining the structure for the newsletter form values
interface FormValues {
  email: string;
}

const Blogs = () => {

  // Redux dispatch function to trigger actions
  const dispatch = useDispatch();
  // Selector to get the current like state from the Redux store
  const likes = useSelector(selectAllLikes);

  // State for storing all blog posts
  const [posts, setPosts] = useState([]);
  // State for the current page number in pagination
  const [currentPage, setCurrentPage] = useState(1);
  // Constant defining how many posts to show per page
  const [postsPerPage] = useState(10);
  // State for storing the blogs filtered by the selected category
  const [filteredBlogs, setfilteredBlogs] = useState<blogtype[]>();
  // React Hook Form methods for the main form (currently unused, likely leftover)
  const form = useForm();
  // React Hook Form methods specifically for the newsletter modal form
  const methods = useForm<FormValues>({
    defaultValues: {
      email: "",
    },
  });
  // Destructure methods and state from React Hook Form for the modal form
  const { register, handleSubmit, formState, setError, clearErrors, control } =
    methods; // Changed from 'form' to 'methods' to match initialization
  const { errors } = formState;

  // Hook for programmatic navigation
  const router = useRouter();
  // Base URL for API calls (potentially from environment variables)
  const baseUrl = process.env.BASE_URL;

  // Function to fetch all blogs from the API
  const fetchBlogs = async () => {
    const response = await fetch("/api/blogs/getAllBlogs");
    const data = await response.json();
    // Reverse the array to show newest blogs first
    setPosts(data.allBlogs.reverse());
    setfilteredBlogs(data.allBlogs.reverse());
    return data.allBlogs; // No need to reverse again here
  };

  // Function to handle newsletter subscription form submission
  const onSubmit = async () => {
    // Basic client-side validation (optional, but good practice)
    if (!emailAddress || !emailAddress.includes('@')) {
      toast.error("Please enter a valid email address.");
      return;
    }

    const data = { emailAddress }; // Data to send to the API

    try {
      const response = await fetch("/api/mailchimpSubscription", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      let responseData;
      try {
        responseData = await response.json();
      } catch (e) {
        // If parsing JSON fails (e.g., empty response or not JSON)
        console.error("Failed to parse JSON response:", e);
        // Use a generic error message if JSON parsing fails for an error response
        if (!response.ok) {
          toast.error(`Error: ${response.status} - ${response.statusText || 'An unexpected error occurred.'}`);
          return;
        }
        // If it was a success response but JSON parsing failed, it's an unexpected issue
        toast.error("Received an invalid response from the server.");
        return;
      }


      if (!response.ok) {
        // Handle API errors (e.g., 400, 409, 500)
        const errorMessage = responseData.message || responseData.error || `Oops! An error occurred (Status: ${response.status}).`;
        toast.error(errorMessage);
        console.error("API Error:", response.status, responseData);
      } else {
        // Handle successful subscription (e.g., 200 or 201)
        const successMessage = responseData.message || "Successfully subscribed to the newsletter!";
        toast.success(successMessage);
        setIsOpen(false); // Close the modal on success (assuming setIsOpen is available)
      }

    } catch (error) {
      // Handle network errors or other unexpected issues during the fetch itself
      console.error("Network error or other client-side error:", error);
      toast.error(
        "A network error occurred, or the server could not be reached. Please try again."
      );
    }
  };

  // useEffect hook to fetch blogs when the component mounts and scroll to top
  useEffect(() => {
    fetchBlogs();
    window.scrollTo({
      top: 100, // Scroll down slightly from the very top
      behavior: "smooth",
    });
  }, []); // Empty dependency array ensures this runs only once on mount

  // Function to handle liking/unliking a blog using Redux
  const likeHandle = (blogId: string) => {
    dispatch(toggleLike(blogId)); // Dispatch the toggleLike action with the blog ID
  };

  // Calculate indices for pagination (currently applied to 'posts', not 'filteredBlogs')
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost); // Slice the posts array for the current page

  // Function to update the current page state for pagination
  function paginate(pageNumber: number) {
    setCurrentPage(pageNumber);
  }

  // Fetch blogs using React Query
  const {
    data: blogs, // Renamed data to 'blogs' for clarity
    isLoading,
    isError,
  } = useQuery<blogtype[]>("blogs", fetchBlogs); // 'blogs' is the query key

  // Fetch categories using React Query
  const { data: categories } = useQuery<CategoryType[]>(
    "categories", // Query key for categories
    async () => {
      const response = await axios.get("api/productDomain");
      return response.data;
    }
  );

  // State to keep track of the currently selected category filter
  const [selectedCategory, setSelectedCategory] = useState("All");
  // State to track which blog post is expanded (currently unused in logic shown)
  const [expandedBlogId, setExpandedBlogId] = useState(null);
  // State to control the visibility of the newsletter modal
  const [isOpen, setIsOpen] = useState(true); // Modal starts open
  // State to store the email input value from the modal form
  const [emailAddress, setEmailAddress] = useState("");

  // Display loading state while blogs are being fetched
  if (isLoading) {
    return <div className="p-4">Loading...</div>;
  }

  // Display error state if fetching blogs fails
  if (isError) {
    return (
      <div className="p-4 bg-red-500 text-white">Error fetching blogs</div>
    );
  }

  // Static array defining the categories displayed in the circles
  const uniqueCategories = [
    // ... (category definitions)
    {
      img: "/images/skin c.png",
      category: "All",
      link: "Skin Care", // Link seems related but not directly used for filtering here
    },
    {
      img: "/images/hair care.png",
      category: "HAIR CARE",
      link: "Hair Care",
    },
    {
      img: "/images/body.png",
      category: "BODY CARE",
      link: "Fragrance",
    },
    {
      img: "/images/skin c.png",
      category: "SKIN CARE",
      link: "Skin Care",
    },

    {
      img: "/images/face.png",
      category: "FACE CARE",
      link: "Face Care",
    },
    {
      img: "/images/skin caree.png",
      category: "HEALTH CARE",
      link: "Health Care",
    },
    {
      img: "/images/diet.png",
      category: "DIET CARE",
      link: "Diet Care",
    },
    {
      img: "/images/home_remedies.png",
      category: "HOME REMEDIES",
      link: "Home Remedies",
    },
    {
      img: "/images/tips.png",
      category: "TIPS & TRICKS",
      link: "Tips & Tricks",
    },
    {
      img: "/images/fruits.png",
      category: "FRUITS & VEGITABLES",
      link: "Fruts & Vegitables",
    },
    {
      img: "/images/science_hinduism.png",
      category: "HINDUISM SCIENCE",
      link: "Hinduism Science",
    },
    {
      img: "/images/indian_culture.png",
      category: "INDIAN CULTURE",
      link: "Indian Culture",
    },
    {
      img: "/images/made_in_india.png",
      category: "HISTORY OF INDIA",
      link: "History of India",
    },
    {
      img: "/images/herbs.png",
      category: "HERBS ",
      link: "Herbs",
    },
    {
      img: "/images/ayurveda.png",
      category: "AYURVEDA",
      link: "Ayurveda",
    },
  ];

  // Function to filter blogs based on the selected category
  const filterBlogsByCategory = (category: any) => {
    // Toggle selection or set the new category
    setSelectedCategory(
      category.category === selectedCategory ? "All" : category.category
    );
    // Filter the original 'blogs' data fetched by React Query
    const filteredResult = blogs?.filter((item) => {
      // Check if the blog's category array includes the selected category
      return item.category.indexOf(category.category) >= 0;
    });
    // Update the 'filteredBlogs' state based on selection
    category.category === "All"
      ? setfilteredBlogs(blogs) // Show all if 'All' is selected
      : setfilteredBlogs(filteredResult); // Show filtered results
    setExpandedBlogId(null); // Reset expanded blog state on filter change
  };

  // Function to handle clicking on a blog (currently only sets expanded state)
  const handleBlogClick = (blogId: any) => {
    setExpandedBlogId(expandedBlogId === blogId ? null : blogId);
  };

  // Helper function to check if a blog is expanded (currently unused in logic shown)
  const isBlogExpanded = (blogId: any) => expandedBlogId === blogId;

  // Main component render
  return (
    <div className="w-full bg-white">
      {/* Newsletter Subscription Modal */}
      <Modal isOpen={isOpen} onChange={() => setIsOpen(!isOpen)}>
        <div className="bg-white p-6 rounded-lg w-full">
          <h1 className="text-xl font-semibold mb-4">
            Sign up for our newsletter
          </h1>
          {/* Form using React Hook Form */}
          <form
            className="w-full"
            onSubmit={(e) => {
              clearErrors(); // Clear previous errors
              handleSubmit(onSubmit)(e); // Validate and call onSubmit
            }}
            autoComplete="off"
          >
            {/* Provide form methods to nested components */}
            <FormProvider {...methods}>
              <Controller
                name="email"
                control={control}
                rules={{
                  required: "Email Address is required",
                  pattern: { // Add pattern rule for email validation
                    value: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g,
                    message: "Enter a valid email address"
                  }
                }}
                render={({ field }) => (
                  <TextField
                    InputLabelProps={{
                      style: { fontFamily: "Inter" },
                    }}
                    InputProps={{
                      style: { fontFamily: "Inter" },
                    }}
                    sx={{
                      fontFamily: "Inter",
                      width: "100%",
                      marginBottom: "16px",
                    }}
                    // Spread field props (value, onChange, onBlur) - register is redundant here
                    {...field}
                    variant={"outlined"}
                    fullWidth
                    // Remove direct value binding, Controller handles it via field.value
                    // value={emailAddress}
                    // Remove register here, Controller handles registration
                    // {...register("email", {
                    //   required: "Email Address is required",
                    //   pattern: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g,
                    // })}
                    label="Email Address"
                    error={!!errors.email}
                    helperText={
                      errors.email ? String(errors.email?.message) : null
                    }
                    // Update local state AND form state via field.onChange
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                       field.onChange(event); // Update RHF state
                       setEmailAddress(event.target.value); // Update local state (if still needed)
                    }}
                  />
                )}
              />

              <Button
                variant="contained"
                // Use type="submit" for standard form submission behavior
                type="submit"
                // onClick={onSubmit} // Remove onClick, handled by form's onSubmit
                className="w-full bg-[#24423A] text-white py-2 mt-2 hover:bg-[#1d352e]"
                style={{
                  backgroundColor: "#24423A",
                  textTransform: "none",
                }}
              >
                Sign up for newsletter
              </Button>
            </FormProvider>
          </form>
        </div>
      </Modal>

      {/* Banner Component */}
      <Banner />

      {/* Main content area */}
      <div className=" m-4 sm:m-5 mb-10">
        {/* Categories Section Header */}
        <div className="flex">
          <div className="pl-[15px] pr-[20px] text-primary text-[21px] font-semibold uppercase">
            CATEGORIES
          </div>
          <div className="flex items-center flex-grow">
            <hr className="border-[1px] text-[#484a498c] opacity-[0.55] w-full" />
          </div>
        </div>

        {/* Category Circles List */}
        <div className="flex mt-5 items-center justify-between px-2 overflow-x-auto cursor-pointer">
          {uniqueCategories.map((category, index) => (
            <CategoryCircle
              key={index}
              category={category}
              isSelected={selectedCategory === category.category}
              onClick={() => filterBlogsByCategory(category)} // Pass the category object
            />
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 mt-4 md:mt-10 gap-2 md:gap-x-5 max-w-[1440px] m-auto px-0 lg:px-20">
          {/* Map through the filtered blogs */}
          {filteredBlogs &&
            filteredBlogs.map((blog, index) => {
              // Format the date for display
              const date = new Date(blog.date);
              const formattedDate = `${date.toLocaleString("default", {
                month: "long",
              })} ${date.getDate()}, ${date.getFullYear()}`;

              return (
                <div
                  key={blog._id} // Use unique blog ID as key
                  className="flex bg-transparent rounded-lg mt-5 overflow-hidden border-b min-h-[110px] shadow-lg transition-shadow hover:shadow-xl"
                >
                  {/* Blog Banner Image */}
                  <div className="relative aspect-[16/9] rounded-[10px] w-[140px] h-auto overflow-hidden flex-shrink-0 ">
                    <Image
                      className="absolute inset-0 w-full h-full object-cover text-transparent p-1 rounded-lg hover:cursor-pointer"
                      src={blog.banner}
                      layout="fill"
                      alt="image"
                      // Navigate to blog details page on image click
                      onClick={() => {
                        router.push("/blogs/" + blog._id);
                      }}
                    />
                  </div>

                  {/* Blog Details Section */}
                  <div className="p-2 md:p-4 w-full flex flex-col justify-between">
                    <div>
                      {/* Blog Date */}
                      <h1 className="text-[14px] m-0 opacity-60 line-clamp-1">
                        {formattedDate}
                      </h1>
                      {/* Blog Title (clickable) */}
                      <h1
                        className="text-[#24423A] text-[16px] font-[700] cursor-pointer overflow-hidden line-clamp-2"
                        // Navigate to blog details page on title click
                        onClick={() => {
                          router.push("/blogs/" + blog._id);
                        }}
                      >
                        {blog.title}
                      </h1>
                    </div>
                    {/* Blog Footer (Keywords and Like Button) */}
                    <div className="flex items-center justify-between">
                      {/* Blog Keywords */}
                      <div className="line-clamp-1 flex-grow ">
                        {blog.keywords}
                      </div>
                      {/* Like Button Area */}
                      <div className="flex-shrink-0 ml-2">
                         {/* Like button using Redux state */}
                         <button onClick={() => likeHandle(blog._id)} className="flex items-center">
                            {/* Conditionally render filled or empty heart based on Redux state */}
                            {likes[blog._id]?.likedByCurrentUser ? (
                              <FaHeart className="text-red-500 w-4 h-4" /> // Added size
                            ) : (
                              <FaRegHeart className="text-gray-500 w-4 h-4" /> // Added size
                            )}
                            {/* Display like count from Redux state */}
                            <span className="ml-1 text-sm">{likes[blog._id]?.count || 0}</span>
                          </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Pagination Controls (Currently Commented Out) */}
        {/* <div className="mt-5">
          {selectedCategory === "All" && (
            <Pagination
              postsPerPage={postsPerPage}
              totalPosts={posts.length}
              paginate={paginate}
            />
          )}
        </div> */}
      </div>
    </div>
  );
};

export default Blogs;