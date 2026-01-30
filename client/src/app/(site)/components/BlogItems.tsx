'use client';
import { useQuery } from 'react-query';
import axios from 'axios';
import { Skeleton } from '@mui/material';
import Image from 'next/image';
import { FaRegHeart, FaArrowRight } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const Blogs = () => {
    const router = useRouter();
    const { data: blogs, isLoading } = useQuery('recentBlogs', async () => {
        const res = await axios.get('/api/blogs/getRecentBlogs');
        return res.data;
    });

    return (
        <div className="mt-[35px] w-full">
            <div className="flex">
                <Link
                    href="/blogs"
                    className="pl-[20px] pr-[13px] text-primary text-[24px] font-semibold font-Lato"
                >
                    Blogs
                </Link>

            </div>
            {isLoading && (
                <div className="w-[90%] mx-auto">
                    <Skeleton variant="rounded" height={100} />
                </div>
            )}
            {!isLoading && blogs && blogs.length === 0 && (
                <div className="mx-5"> Sorry, No blogs to show...</div>
            )}
            <div className="my-5 flex flex-col sm:flex-row ml-4">
                <section className="w-full sm:w-[60%]">
                    {[...(blogs || [])].reverse().map((blog, index) => {
                        const date = new Date(blog.date);
                        const formattedDate = `${date.toLocaleString('default', {
                            month: 'long',
                        })} ${date.getDate()}, ${date.getFullYear()}`;

                        return (
                            <div key={index}>
                                {index === 0 ? (
                                    <div
                                        className="relative bg-[#FFFFFF] mt-7 shadow-lg overflow-hidden cursor-pointer h-[200px] sm:w-full sm:h-[400px] md:h-[400px] w-[330px] md:w-full mb-2"
                                        onClick={() => router.push('/blogs/' + blog._id)}
                                    >
                                        {/* Blog Image */}
                                        <Image
                                            quality={100}
                                            src={blog.banner}
                                            alt="image"
                                            layout="fill" // Ensures the image fills the parent container
                                            objectFit="cover"
                                            className="absolute inset-0 w-full h-full z-0"
                                            loading='lazy'
                                        />

                                        {/* Black Overlay */}
                                        <div className="absolute inset-0 bg-black bg-opacity-50 z-10"></div>

                                        {/* Text Content */}
                                        <div className="relative z-20 p-5 text-white flex flex-col justify-end h-full mx-2">
                                            <h1 className="text-[16px] md:text-[24px] font-bold mb-2">{blog.title}</h1>
                                            <div
                                                className="text-[14px] md:text-[16px] font-medium"
                                                dangerouslySetInnerHTML={{ __html: blog.content.slice(0, 100) + '...' }}
                                            ></div>

                                        </div>
                                    </div>

                                ) : null}
                            </div>
                        );
                    })}
                </section>

                <aside className="w-full sm:w-[30%] sm:pl-5 flex flex-col justify-between pt-7">
                    {[...(blogs || [])].reverse().map((blog, index) => {
                        const date = new Date(blog.date);
                        const formattedDate = `${date.toLocaleString('default', {
                            month: 'long',
                        })} ${date.getDate()}, ${date.getFullYear()}`;

                        return (

                            <div
                                key={index}
                                onClick={() => router.push('/blogs/' + blog._id)}
                                className="flex bg-transparent ml-[-5px] md:mt-2 lg:mt-0 overflow-hidden p-1 cursor-pointer h-32"
                            >
                                <div className="relative aspect-[8/4] w-[40%]">
                                    <Image
                                        quality={100}
                                        className="object-cover"
                                        src={blog.banner}
                                        layout="fill"
                                        alt="image"
                                    />
                                </div>
                                <div className="pl-4 w-[60%]">
                                    <h1 className="text-[#24423A] text-[18px] font-[700]">
                                        {blog.title.length > 50 ? (
                                            <>{blog.title.slice(0, 50)}...</>
                                        ) : (
                                            blog.title
                                        )}
                                    </h1>
                                    <div className="mt-3 text-sm opacity-75">{formattedDate}</div>
                                </div>
                            </div>

                        );
                    })}
                </aside>
            </div>
        </div>
    );
};

export default Blogs;