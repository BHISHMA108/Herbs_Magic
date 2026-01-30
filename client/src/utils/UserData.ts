import { jwtDecode } from "jwt-decode";

export interface UserData {
  _id: string;
  phone: string;
  email: string;
  username: string;
  role: string;
  firstName: string;
  lastName: string;
  gender: string;
}

export const decodeAndStoreUserData = (): UserData | null => {
  if (typeof window === "undefined") return null; // Ensure it's running on the client

  const token = localStorage.getItem("user"); // Get token string
  if (!token) return null; // If no token found, return null

  try {
    const decoded: any = jwtDecode(token); // Decode the token
    const user = decoded.user; // Extract the nested user object

    if (!user) return null; // Ensure user data exists

    const userData: UserData = {
      _id: user._id,
      phone: user.phone,
      email: user.email,
      username: user.username,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
      gender: user.gender || "Not specified", // Provide a default if gender is missing
    };

    // Store the extracted user data in localStorage
    localStorage.setItem("userData", JSON.stringify(userData));

    return userData;
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};
