// lib/auth.ts
import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;

export async function getUserFromToken(req: NextRequest) {
  try {
    const token = req.cookies.get("authToken")?.value;

    if (!token) return null;

    const payload = jwt.verify(token, JWT_SECRET) as {
      userId: string;
      email: string;
      name: string;
      role: string;
    };

    return payload; // ← This object has userId which we use as author
  } catch (error) {
    return null;
  }
}