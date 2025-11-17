//protect routes


import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/token";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer "))
    return res.status(401).json({ error: "Unauthorized" });

  try {
    const token = authHeader.split(" ")[1];
    const decoded: any = verifyToken(token);

    req.user = decoded.userId; // attaches userId to the built-in Request
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
};


