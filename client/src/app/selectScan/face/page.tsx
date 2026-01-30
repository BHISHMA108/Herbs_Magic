'use client';
import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
// import ChatbotIcon from '@/components/ChatbotIcon';
// import Testimonial from '@/components/Testimonial';
import { useQuery } from "react-query";
import Link from 'next/link'; // Import Link from Next.js
import { UserDatatype } from "@/types/types";
import axios from "axios";
import { useSelector } from "react-redux";
//face detection API
// @ts-ignore
import * as faceapi from 'face-api.js';


const FaceClassify: React.FC = () => {
    interface Prediction{
        label: string;
        score: BigInteger;
      }
    const [imageSrc, setImageSrc] = useState<string | ArrayBuffer | null>(null);
    const [predictions, setPredictions] = useState<Prediction[]>([]);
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

//get logged in user data
    const { data: userData, isLoading, isFetching, refetch } = useQuery<UserDatatype>(['userData'],
        async () => {
            let res = await axios.get("http://localhost:8000/api/userData/", {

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


//main code functions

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
            // 🔍 FACE DISEASE PREDICTION
            const resFace = await fetch('http://localhost:8000/face/predict_face', {
                method: 'POST',
                body: formData
            });
            const dataFace = await resFace.json();
            console.log("🧠 Face Prediction Response: ", dataFace);
    
            if (dataFace.message === "No face detected.") {
                alert("No face detected");
                return;
            }
    
            setPredictions(
                dataFace.detected_diseases.map(
                  ([label, score]: [string, number]) => ({ label, score })
                )
              );
              
    
            // 🧴 SKIN ANALYSIS (New Addition)
            const base64Image = imageSrc.toString(); // use imageSrc directly as base64
            const resSkin = await fetch('http://localhost:8000/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ image_data: base64Image })
            });
    
            const dataSkin = await resSkin.json();
            console.log("💆 Skin Analysis Response:", dataSkin);
    
            // Optional: You can display this info in UI
            // setSkinType(dataSkin.skin_type);
            // setSkinConditions(dataSkin.skin_conditions);
            // setSkinScores(dataSkin.skin_scores);
    
        } catch (error) {
            console.error('❌ Error in submitImage:', error);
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

    const onFaceDetected = () => {
        console.log("face detected")
      };

      const detectFace = async () => {
        if (videoRef.current) {
            const result = await faceapi.detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions());
            if (result.length > 0) { 
                console.log("Face(s) detected:", result.length);
                onFaceDetected();
                // STEP 1: You can add your additional logic here for what happens when a face is detected.
            } else {
                console.log("No face detected.");
            }
        }
        requestAnimationFrame(detectFace); // Keep detecting faces continuously
    };
    
      
      useEffect(() => {
        const loadModels = async () => {
          await faceapi.loadTinyFaceDetectorModel('/models'); // Load model files from /models
          console.log("Models loaded");
        };
      
        loadModels(); // Only load models on component mount

        if (videoRef.current) {
            videoRef.current.addEventListener("play", () => {
              detectFace(); // Start detecting faces when video starts playing
            });
          }
      }, []);
    return (
    
        <div className="flex flex-col items-center p-4 rounded-lg mx-auto my-5">
        {!isResult && (
          <div 
            className="flex flex-col items-center md:w-full bg-bg-light font-worksans max-h-[70vh]"
            style={{ overflow: "hidden" }}
          >
            {/* Initial UI - Two Card Layout as shown in the image */}
            {!isWebcamActive && !isImage && (
              <div className="grid md:grid-cols-2 gap-6 w-full max-w-4xl">
                {/* Skin Scan Card */}
                <div className="border border-gray-200 rounded-md pt-6 px-6 flex flex-col">
                  <h2 className="text-lg font-medium mb-3">Skin Scan</h2>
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
              </div>
            )}
            <div className={`relative w-full h-auto ${isFullScreen ? 'fixed top-0 left-0 w-full h-full z-50' : ''}`}>
                <video ref={videoRef} crossOrigin='anonymous' autoPlay className="w-full h-auto object-cover rounded-lg" style={{ display: 'none', height: "450px" , transform: 'scaleX(-1)' }}></video>

                {isWebcamActive && (
                    <div>
                    {/* Overlay with oval cutout */}
                    <div className="absolute top-0 left-0 w-full h-full">
                        <div className="relative w-full h-full">
                            {/* Text: Align your face in the circle */}
                            <div className="absolute w-full text-center text-white top-1/4 transform -translate-y-16 z-10">
                                <p className="text-xl">Align your face in the circle</p>
                            </div>
                
                            {/* Oval cutout */}
                            <div className="absolute w-48 h-64 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-4 rounded-full border-transparent bg-transparent z-10">
                                <div className="absolute inset-0" style={{ clipPath: 'ellipse(50% 50% at 50% 50%)', backgroundColor: 'black', opacity: '0' }}></div>
                            </div>
                        </div>
                    </div>
                
                    {/* Shutter button */}
                    <button
                        onClick={captureImage}
                        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white rounded-full border-4 border-gray-400 p-4 hover:bg-gray-200 z-20"
                    >
                        <div className="w-8 h-8 bg-gray-500 rounded-full"></div>
                    </button>
                </div>
                
                )}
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


            
            </div>
            </div>)}

            {/* Predictions */}
            {isResult && (<div className="flex flex-col-reverse md:flex-row">
            {/* Left side: Disease list */}
            <div className="w-full">
                        {(predictions.length === 0 ? (
                            <div className='mx-5'>
                            <p className="flex justify-between p-4 border border-gray-300 mb-4 rounded-md shadow-sm">No diseases detected.</p>
                            </div>
                        ) : (
                            <div className='mx-5'>
                                
                                {predictions.map((disease, index) => (
                                   <div
                                       key={index}
                                       className="flex justify-between p-4 border border-gray-300 mb-4 rounded-md shadow-sm"
                                   >
                                       <span>{disease.label}</span>
                                       <span>{Number(disease.score)}/10</span>   
                                    </div>
                                 ))}
                              </div>

                        ))}
                    </div>

            {/* Right side: Image and total score */}
            <div className='mx-5'>
            <div className="w-full h-auto">
                <img
                    src={imageSrc as string}
                    alt="Uploaded face"
                    className="w-[1000px] h-[500px] object-cover rounded-md shadow-md"
                />
                </div>

                <div className="mt-6">
                <strong>SKIN HEALTH SCORE: </strong>
                
                <span>{Math.floor(predictions.reduce((accumulator, currentValue) => accumulator + (10- Number(currentValue.score)), 0))/predictions.length}</span>
                </div>
            </div>
            </div>)}
            <br />
            {/* <div className='md:hidden'>{!isFullScreen && <Testimonial />}</div>
            
            {!isFullScreen && <ChatbotIcon />} */}

        </div>
    );
};

export default FaceClassify;
