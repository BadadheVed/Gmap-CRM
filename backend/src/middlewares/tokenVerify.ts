// import { Request, Response, NextFunction } from "express";
// import jwt from "jsonwebtoken";

// export const verifyToken = (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   if (req.path === "/") {
//     return next();
//   }
//   console.log("verifyToken middleware called");
//   const token = req.cookies?.token;
//   if (!token) {
//     return res.status(401).json({ message: "No token provided" });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET!);
//     (req as any).user = decoded;
//     next();
//   } catch (err) {
//     return res.status(403).json({ message: "Invalid token" });
//   }
// };
