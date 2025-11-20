import prisma from "../../prisma/prisma";
import bcrypt from "bcryptjs";
import { generateToken } from "../../utils/token";
import { RegisterDTO, LoginDTO } from "./auth.types";
import jwt from "jsonwebtoken";


const ACCESS_TOKEN_SECRET = process.env.JWT_SECRET!;
const REFRESH_TOKEN_SECRET = process.env.REFRESH_SECRET!;
console.log("JWT_SECRET =", ACCESS_TOKEN_SECRET);
console.log("REFRESH_SECRET =", REFRESH_TOKEN_SECRET);

class AuthService {
  // ---------------------------
  // Register new user
  // ---------------------------
  async register(data: RegisterDTO) {
    const { name, email, password } = data;

    // Check if user already exists
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw new Error("Email already registered");

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create User
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword },
    });

    // Generate tokens
    const accessToken = this.generateAccessToken(user.id);
    const refreshToken = await this.generateRefreshToken(user.id);

    return { user, accessToken, refreshToken };
  }

  // ---------------------------
  // Login user
  // ---------------------------
  async login(data: LoginDTO) {
    const { email, password } = data;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error("Invalid email or password");

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("Invalid email or password");

    // Generate tokens
    const accessToken = this.generateAccessToken(user.id);
    const refreshToken = await this.generateRefreshToken(user.id);

    return { user, accessToken, refreshToken };
  }

  // ---------------------------
  // Generate Access Token
  // ---------------------------
  private generateAccessToken(userId: number) {
    return jwt.sign({ userId }, ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
  }

  // ---------------------------
  // Generate Refresh Token and store in DB
  // ---------------------------
  private async generateRefreshToken(userId: number) {
    const token = jwt.sign({ userId }, REFRESH_TOKEN_SECRET, { expiresIn: "7d" });

    // Save token in DB
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
    await prisma.refreshToken.create({
      data: { token, userId, expiresAt },
    });

    return token;
  }

  // ---------------------------
  // Refresh Access Token
  // ---------------------------
  async refreshToken(token: string) {
    if (!token) throw new Error("Token required");

    // Check DB
    const tokenEntry = await prisma.refreshToken.findUnique({ where: { token } });
    if (!tokenEntry) throw new Error("Invalid refresh token");

    // Verify JWT
    const payload: any = jwt.verify(token, REFRESH_TOKEN_SECRET);

    // Generate new access token
    const accessToken = this.generateAccessToken(payload.userId);

    // Fetch user details to return
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: { id: true, name: true, email: true },
    });

    return { accessToken, user };
  }

  // ---------------------------
  // Logout user (delete refresh token)
  // ---------------------------
  async logout(token: string) {
    await prisma.refreshToken.deleteMany({ where: { token } });
  }
}

export default new AuthService();
