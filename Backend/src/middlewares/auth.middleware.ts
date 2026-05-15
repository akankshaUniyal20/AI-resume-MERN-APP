import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import tokenBlacklistModel from "../models/blacklist.model";

type AuthRequest = Request & {
  cookies: {
    token?: string;
  };
  user?: string | jwt.JwtPayload;
};

export async function authUser(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      message: "Token not provided.",
    });
  }

  const isTokenBlacklisted = await tokenBlacklistModel.findOne({
    token,
  });

  if (isTokenBlacklisted) {
    return res.status(401).json({
      message: "token is invalid",
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    );

    req.user = decoded;

    return next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid token.",
    });
  }
}