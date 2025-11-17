//jwt helper
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env";

// Create JWT Token
export const generateToken = (userId: string) => {
  return jwt.sign({ userId },           // Payload (data you want to store)
    JWT_SECRET,                      // Secret key (from .env file)   
    { expiresIn: "7d" });              // Token expiration (7 days) 
};

// Verify Token
export const verifyToken = (token: string) => {
  return jwt.verify(token, JWT_SECRET) as { userId: string };
};
