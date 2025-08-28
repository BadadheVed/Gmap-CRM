import { Request, Response } from "express";
import { User } from "@/models/User";
import { generateToken } from "@/services/token.service";
import bcrypt from "bcrypt";

export const SignUp = async (req: Request, res: Response) => {
  const { name, email, mobile, password, role, region, zone, territory } =
    req.body;

  if (!name || !email || !password || !region) {
    return res.status(400).json({
      message:
        "Name, region, and either email or mobile, and password are required",
    });
  }

  try {
    const existingUser = await User.findOne({
      $or: [{ email }, { mobile }],
    });

    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User already exists with this email or mobile" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      email,
      mobile,
      password: hashedPassword,
      role: role || "FieldRep",
      region,
      zone,
      territory,
    });

    await newUser.save();

    const payload = {
      id: String(newUser._id),
      name: newUser.name,
      email: newUser.email || "",
    };
    const token = await generateToken(payload);

    return res.status(201).json({
      message: "User created successfully",
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        mobile: newUser.mobile,
        role: newUser.role,
        region: newUser.region,
        zone: newUser.zone,
        territory: newUser.territory,
      },
      password: newUser.password,
    });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const Login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!user.password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const payload = {
      id: String(user._id),
      name: user.name,
      email: user.email,
    };
    const token = await generateToken(payload);

    user.token = token;
    await user.save();
    const isProduction = process.env.NODE_ENV === "production";
    const isDevelopment = !isProduction;

    const cookieOptions = {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? ("none" as const) : ("lax" as const),
      maxAge: 24 * 60 * 60 * 1000,
      domain: isProduction ? undefined : undefined,
      path: "/",
    };

    console.log("Cookie options:", cookieOptions);

    // Set the cookie
    res.cookie("token", token, cookieOptions);
    res.cookie("test", "working", {
      httpOnly: false,
      secure: false,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.json({ message: "Login successful" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
