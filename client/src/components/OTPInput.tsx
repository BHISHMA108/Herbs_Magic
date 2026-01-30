import React, { useState, useEffect } from "react";
import { Button, Alert } from "@mui/material";
import { MuiOtpInput } from "mui-one-time-password-input";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { login } from "@/redux/Features/auth/authSlice";
import toast from "react-hot-toast";
import axios from "axios";
import { decodeAndStoreUserData } from "@/utils/UserData";

interface OTPInputProps {
  phoneNumber: string;
  onBack: () => void;
}

const OTPInput: React.FC<OTPInputProps> = ({ phoneNumber, onBack }) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(20);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const dispatch = useDispatch<AppDispatch>();

  // Screen size breakpoints
  const isMobile = screenWidth <= 768;
  const isSmallScreen = screenWidth <= 375;
  const isTinyScreen = screenWidth <= 320;

  // Handle screen size changes
  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
      
    const handleSubmit = async () => {
        if (otp.length !== 6) {
            setError('Please enter a valid 6-digit OTP');
            return;
        }


        try {
            const response: any = await dispatch(login({ phoneNumber, otp })).unwrap();
            if (response.status === 200) {
                if (response.data.token) {
                    localStorage.setItem('authToken', response.data.token);
                    decodeAndStoreUserData();
                } else {
                    console.warn("No token in login response:", response);
                    return;
                }
                
                setError('');
                toast.success('OTP verification successful!');
                decodeAndStoreUserData(); // Call decodeAndStoreUserData after successful login and token storage
                if (typeof window !== "undefined" && window.fbq) {
                    window.fbq("track", "Login", {
                        userData: JSON.stringify(localStorage.getItem('userData')),
                    });
                }
                if (typeof window !== 'undefined' && window.gtag) {
                    window.gtag('event', 'Login', {
                        items: [
                            {
                                userData: JSON.stringify(localStorage.getItem('userData')),
                            },
                        ],
                    });
                }
            } else {
                setError(response.message || 'Failed to verify OTP');
                toast.error(response.message || 'OTP verification failed');
            }
        } catch (error: any) {
            setError(error?.response?.data?.message || 'Failed to verify OTP');
            toast.error('OTP verification failed');
        }
    };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isResendDisabled && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      setIsResendDisabled(false);
    }
    return () => clearInterval(interval);
  }, [timer, isResendDisabled]);
  

  const handleChange = (value: string) => {
    setOtp(value);
    setError("");
  };

  const handleResendOtp = async () => {
    if (isResendDisabled) return;
    try {
      setError("");
      toast("Resending OTP...");
      const response = await axios.post("/api/generateWpOtp", {
        number: phoneNumber,
      });
      if (response.data.message) {
        toast.success(response.data.message);
        setIsResendDisabled(true);
        setTimer(30);
      }
    } catch (error: any) {
      setError(error.response?.data?.error || "Failed to resend OTP");
      toast.error("Failed to resend OTP");
    }
  };

  // Calculate OTP input field size based on screen width
  const getOtpFieldSize = () => {
    if (isTinyScreen) return { width: 36, height: 40, gap: 1, fontSize: 14 };
    if (isSmallScreen) return { width: 40, height: 45, gap: 1, fontSize: 16 };
    if (isMobile) return { width: 45, height: 50, gap: 2, fontSize: 18 };
    return { width: 50, height: 55, gap: 4, fontSize: 20 };
  };

  const fieldSize = getOtpFieldSize();

  // Mobile view
  if (isMobile) {
    return (
      <div
        className="h-auto w-full max-w-[600px] bg-white text-center mx-auto rounded-lg"
        style={{ padding: isTinyScreen ? 8 : 12 }}
      >
        <div
          className="w-full mx-auto"
          style={{ maxWidth: isTinyScreen ? 280 : 350 }}
        >
          <h3 className="text-[#003334] font-semibold text-lg mb-1 mt-4">
            OTP Verification
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Please enter verification code sent to {phoneNumber}
          </p>

          <div className="mb-4">
            <MuiOtpInput
              value={otp}
              onChange={handleChange}
              length={6}
              TextFieldsProps={{
                placeholder: "-",
                variant: "outlined",
                className: "bg-white border-gray-300 rounded-md",
                inputProps: { inputMode: "numeric" }, // Enforces number keyboard
              }}
              gap={fieldSize.gap}
              sx={{
                "& .MuiOutlinedInput-root": {
                  width: fieldSize.width,
                  height: fieldSize.height,
                  minWidth: "unset",
                  borderRadius: "4px",
                  overflow: "visible",
                  border: "1px solid #ccc",
                  boxSizing: "border-box",
                  margin: `0 ${fieldSize.gap}px`,
                },
                "& .MuiInputBase-input": {
                  height: fieldSize.height,
                  padding: "0",

                  fontSize: `${fieldSize.fontSize}px`,
                  textAlign: "center",
                  lineHeight: `${fieldSize.height}px`,
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#ccc",
                },
                "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#003334 !important",
                  borderWidth: "1px !important",
                },
              }}
            />

            {error && (
              <Alert severity="error" className="mb-2 text-sm">
                {error}
              </Alert>
            )}
          </div>

          <Button
            variant="contained"
            onClick={handleSubmit}
            className="w-full py-3 mb-3 normal-case rounded-md"
            sx={{
              backgroundColor: "#003334",
              color: "white",
              "&:hover": {
                backgroundColor: "#004c4e",
              },
              "&:active": {
                backgroundColor: "#001111",
              },
              "&:focus": {
                backgroundColor: "#003334",
              },
            }}
          >
            Verify
          </Button>

          <p className="text-sm text-gray-600 mt-2">
            <span
              className={`text-[#004c3f] ${
                isResendDisabled
                  ? "opacity-50 cursor-not-allowed"
                  : "cursor-pointer"
              }`}
              onClick={handleResendOtp}
            >
              {isResendDisabled ? `Resend Code in ${timer}s` : "Resend Code"}
            </span>
          </p>
        </div>
      </div>
    );
  }

  // Desktop view
  return (
    <div className="h-auto w-full max-w-[600px] p-5 rounded-2xl shadow-lg bg-white text-center mx-auto">
      <h2 className="mb-2 text-2xl font-bold mt-16">OTP Verification</h2>
      <p className="mb-8 text-gray-600 text-base">
        Please enter the OTP sent to {phoneNumber}{" "}
        <span
          className="text-[#004c3f] cursor-pointer font-bold"
          onClick={onBack}
        >
          Change
        </span>
      </p>
      <div className="max-w-[400px] mx-auto">
        <MuiOtpInput
          value={otp}
          onChange={handleChange}
          length={6}
          gap={4}
          TextFieldsProps={{
            placeholder: "-",
            variant: "outlined",
            className: "bg-white border-gray-300 rounded-md",
          }}
          sx={{
            display: "flex", // Make inputs align in a row
            justifyContent: "space-between", // Ensures first and last input are at the edges
            gap: "4px", // Controls spacing between inputs
            "& .MuiOutlinedInput-root": {
              width: 50,
              height: 55,
              minWidth: "unset",
              borderRadius: "4px",
              overflow: "visible",
              border: "1px solid #ccc",
              boxSizing: "border-box",
              margin: "0 4px",
            },
            "& .MuiInputBase-input": {
              height: 55,
              padding: "0",
              fontSize: "20px",
              textAlign: "center",
              lineHeight: "55px",
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#ccc",
            },
            "& .Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#003334 !important",
              borderWidth: "1px !important",
            },
          }}
        />
        {error && (
          <Alert severity="error" className="mb-2">
            {error}
          </Alert>
        )}
        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit}
          className="font-bold text-base py-2 px-5 rounded mb-2 w-full max-w-[400px] mx-auto normal-case mt-6"
          sx={{
            backgroundColor: "#003334",
            color: "white",
            "&:hover": {
              backgroundColor: "#004c4e",
            },
            "&:active": {
              backgroundColor: "#001111",
            },
            "&:focus": {
              backgroundColor: "#003334",
            },
          }}
        >
          Verify
        </Button>
      </div>
      <p className="text-sm text-gray-600 mt-3 mb-10">
        Not received your code?{" "}
        <span
          className={`text-[#004c3f] cursor-pointer font-bold ${
            isResendDisabled ? "opacity-50 cursor-not-allowed" : ""
          }`}
          onClick={handleResendOtp}
        >
          {isResendDisabled ? `Resend code in ${timer}s` : "Resend code"}
        </span>
      </p>
    </div>
  );
};

export default OTPInput;
