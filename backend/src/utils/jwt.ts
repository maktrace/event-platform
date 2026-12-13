import jwt from "jsonwebtoken";
import { UserRole } from "../models/User";

interface JwtPayload {
  userId: string;
  role: UserRole;
}

const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  return secret;
};

export const generateToken = (
  userId: string,
  role: UserRole
): string => {
  return jwt.sign(
    { userId, role },
    getJwtSecret(),
    { expiresIn: "7d" }
  );
};

export const verifyToken = (token: string): JwtPayload => {
  const payload = jwt.verify(token, getJwtSecret());

  if (
    typeof payload === "string" ||
    typeof payload.userId !== "string" ||
    !["user", "organizer"].includes(payload.role)
  ) {
    throw new Error("Invalid token payload");
  }

  return {
    userId: payload.userId,
    role: payload.role as UserRole,
  };
};