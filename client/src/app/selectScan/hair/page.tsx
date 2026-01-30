'use client';
import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
// import ChatbotIcon from '@/components/ChatbotIcon';
// import Testimonial from '@/components/Testimonial';
import Link from 'next/link'; // Import Link from Next.js
import { useQuery } from "react-query";
import { UserDatatype } from "@/types/types";
import axios from "axios";
import { useSelector } from "react-redux";



const HairClassify: React.FC = () => {
    const [imageSrc, setImageSrc] = useState<string | ArrayBuffer | null>(null);
    const [predictions, setPredictions] = useState<string[]>([]);
    const [isWebcamActive, setIsWebcamActive] = useState<boolean>(false);
    const [isImage, setIsImage] = useState<boolean>(false);
    const [isResult, setIsResult] = useState<boolean>(false);
    const [isFullScreen, setIsFullScreen] = useState<boolean>(false); // New state to track fullscreen mode
    const fileInputRef = useRef<HTMLInputElement>(null);
    const cameraInputRef = useRef<HTMLInputElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const router = useRouter();
    const { user } = useSelector((state: any) => state.auth)

        const { data: userData, isLoading, isFetching, refetch } = useQuery<UserDatatype>(['userData'],
            async () => {
            let res = await axios.get("/api/userData/", {
                headers: {
                Authorization: `Bearer ${user}`,
                },

            });
            let response = await axios.get('', {
                headers: {
                Authorization: `Bearer ${user}`,
                },

            })
            console.log(res.data.phone)
            return res.data;
            }, {
            refetchOnMount: true
        })

    const handleFileInput = () => {
        if (fileInputRef.current?.files?.[0]) {
            const file = fileInputRef.current.files[0];
            const reader = new FileReader();
            reader.onload = () => {
                setImageSrc(reader.result);
            };
            reader.readAsDataURL(file);
        } else if (cameraInputRef.current?.files?.[0]) {
            const file = cameraInputRef.current.files[0];
            const reader = new FileReader();
            reader.onload = () => {
                setImageSrc(reader.result);
            };
            reader.readAsDataURL(file);
        } else {
            alert('No file selected.');
        }
        setIsImage(true);
    };

    const startWebcam = async () => {
        if (navigator.mediaDevices.getUserMedia && videoRef.current) {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.style.display = 'block';
                    setIsWebcamActive(true); // Activate webcam and show button
                    setIsImage(false);
                    setIsFullScreen(true); // Enable fullscreen mode
                }
            } catch (error) {
                console.error("Error accessing webcam", error);
            }
        } else {
            console.log("getUserMedia not supported!");
        }
    };

    const captureImage = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (video && canvas) {
            const context = canvas.getContext('2d');
            if (context) {
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
                setImageSrc(canvas.toDataURL('image/png'));
                if (video) video.style.display = 'none';
                setIsWebcamActive(false); // Hide webcam feed after capturing
                setIsImage(true);
                setIsFullScreen(false); // Exit fullscreen mode after capturing
            }
        }
    };

    const submitImage = async () => {
        if (!imageSrc) {
            alert('Please select or capture an image first.');
            return;
        }

        const blob = dataURLToBlob(imageSrc as string);
        const formData = new FormData();
        formData.append('file', blob, 'image.png');

        try {
            const res = await fetch('http://localhost:8000/predict_hair', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            setPredictions(data.diseases);
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred. Please try again.');
        }
        setIsResult(true);
    };

    const dataURLToBlob = (dataURL: string) => {
        const [header, data] = dataURL.split(',');
        const mime = header.match(/:(.*?);/)?.[1] || 'image/png';
        const binary = atob(data);
        const array = [];
        for (let i = 0; i < binary.length; i++) {
            array.push(binary.charCodeAt(i));
        }
        return new Blob([new Uint8Array(array)], { type: mime });
    };

    return (
    
        <div className="flex flex-col items-center p-4 rounded-lg mx-auto my-5">
            <div className={`flex flex-col items-center md:bg-[#3E8E75] md:w-[800px] bg-bg-light rounded-3xl md:shadow-[0_-4px_8px_-2px_rgba(0,0,0,0.2)] font-worksans max-h-[70vh] `}  style = {{overflow:"hidden"}}>
                {!isFullScreen && (
                
                <div className="md:absolute md:top-40 flex flex-col md:my-10">
                    {!isImage && (
              <div className="grid md:grid-cols-2 gap-6 w-full max-w-4xl">
              {/* Skin Scan Card */}
              <div className="border border-gray-200 rounded-md pt-6 px-6 flex flex-col">
                <h2 className="text-lg font-medium mb-3">Hair Scan</h2>
                <p className="text-sm text-gray-600 mb-5">
                  Ensure even lighting, no makeup, and a clear, unobstructed view of your face for an accurate analysis.
                </p>
                <button
                  onClick={startWebcam}
                  className="bg-[#003334] text-white px-4 py-2 rounded text-sm mt-auto self-start">
              <Link href="/selectScan/face">Scan Now</Link>
              </button>
                {/* <button
                  onClick={startWebcam}
                  className="bg-green-800 text-white py-2 px-4 rounded-md text-sm mt-auto self-start hover:bg-green-700 transition"
                >
                  Scan Now
                </button> */}
                <div className="mt-4 flex justify-end">
                  <img 
                    src="/images/skin.png" 
                    alt="Face scan illustration" 
                    className="h-36 w-auto" 
                  />
                </div>
              </div>
              
              {/* Attach Your Photo Card */}
              <div className="border border-gray-200 rounded-md pt-6 px-6 flex flex-col">
                <h2 className="text-lg font-medium mb-3">Attach Your Photo</h2>
                <p className="text-sm text-gray-600 mb-5">
                  Upload a clear, unfiltered photo in good lighting with your face fully visible and free from obstructions.
                </p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-[#003334] text-white px-4 py-2 rounded text-sm mt-auto self-start">
                  <Link href="/selectScan/face">Scan Now</Link>
                </button>
                <div className="mt-4 flex justify-end">
                  <img 
                    src="/images/attach_skin.png" 
                    alt="Upload photo illustration" 
                    className="h-36 w-auto" 
                  />
                </div>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  onChange={handleFileInput}
                />
              </div>
            </div>)}
                    

                    <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        onChange={handleFileInput}
                    />
                </div>
                )}
            
                <div className={`relative w-full h-auto ${isFullScreen ? 'fixed top-0 left-0 w-full h-full z-50' : ''}`}>
                <video ref={videoRef} autoPlay className="w-full h-auto object-cover rounded-lg" style={{ display: 'none', height: "450px" , transform: 'scaleX(-1)' }}></video>

                
                </div>

                {/* Canvas (hidden for capturing) */}
            <div className='md:absolute md:top-40'>
            <canvas ref={canvasRef} style={{ display: 'none'}}></canvas>

            {/* Image preview */}
            {!isWebcamActive && imageSrc && (
                <div className="flex justify-center items-center mb-4">
                    <img
                        src={imageSrc as string}
                        alt="Preview"
                        className="w-[300px] h-[300px] object-cover rounded-full border-8 border-[#3E8E75] md:border-[#F3F4F3]"
                    />
                </div>
            )}


            {/* Classify Image button */}
            {isImage && (
                <div className="flex justify-between w-full">
                    {/* Retake button on the left */}
                    <button
                        onClick={startWebcam} 
                        className="bg-[#3E8E75] md:bg-[#F3F4F3] text-black py-2 px-4 rounded hover:bg-[#50B495] md:hover:bg-[#E6E6E6]"
                    >
                        Retake
                    </button>

                    {/* Proceed button on the right */}
                    <button
                        onClick={submitImage}
                        className="bg-[#3E8E75] md:bg-[#F3F4F3] text-black py-2 px-4 rounded hover:bg-[#50B495] md:hover:bg-[#E6E6E6]"
                    >
                        Proceed
                    </button>
                </div>
            )}


            {/* Predictions */}
            <div className="w-full">
                {isResult && (predictions.length === 0 ? (
                    <p className="text-center text-gray-600">No diseases detected.</p>
                ) : (
                    <ul className="list-disc list-inside pl-5">
                        {predictions.map((disease, index) => (
                            <li key={index} className="text-center text-primary">
                                {disease}
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
            </div>
            </div>
            <br />
            {/* <div className='md:hidden'>{!isFullScreen && <Testimonial />}</div>
            
            {!isFullScreen && <ChatbotIcon />} */}

        </div>
    );
};

export default HairClassify;
