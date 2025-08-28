import { Login, SignUp } from "@/controller/auth.controller";
import { Router } from "express";

const LoginRouter = Router();

LoginRouter.post("/login", Login);
LoginRouter.post("/signup", SignUp);

export default LoginRouter;
