import jwt from "jsonwebtoken";

const secretKey = process.env.JWT_SECRET || "your_secret_key";
interface TokenPayload {
  id: string;
  name: string;
  email: string;
}

export const generateToken = async (payload: TokenPayload) => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined in environment variables");
    }
    const token = jwt.sign(payload, process.env.JWT_SECRET as string);
    return token;
  } catch (error: any) {
    throw new Error("Error Generating Token");
  }
};

export const verifyToken = (token: string) => {
  try {
    const isVerified = jwt.verify(token, secretKey);
    return isVerified;
  } catch (error) {
    throw new Error("Error Verifying Token");
  }
};
