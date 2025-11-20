import { Request, Response } from "express";
import authService from "./auth.service";

export class AuthController {
  // ---------------------------
  // Register a new user
  // ---------------------------
  static async register(req: Request, res: Response) {
    try {
      const { name, email, password } = req.body;
      const result = await authService.register({ name, email, password });
      res.status(201).json(result);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }

  // ---------------------------
  // Login user
  // ---------------------------
  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const result = await authService.login({ email, password });
      res.json(result);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }

  // ---------------------------
  // Refresh access token
  // ---------------------------
  static async refresh(req: Request, res: Response) {
    try {
      const { token } = req.body;
      const { accessToken, user } = await authService.refreshToken(token);
      res.json({ accessToken, user });
    } catch (err: any) {
      res.status(401).json({ error: err.message });
    }
  }

  // ---------------------------
  // Logout user
  // ---------------------------
  static async logout(req: Request, res: Response) {
    try {
      const { token } = req.body;
      await authService.logout(token);
      res.json({ message: "Logged out successfully" });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  }
}

