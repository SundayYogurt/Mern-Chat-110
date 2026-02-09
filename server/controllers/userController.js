const UserModel = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { secret, expiresIn } = require("../config/auth.config");
// เช็๋ค ว่ามี secret ใน env ไหม

if (!secret) {
  throw new Error("secret is not defined in .env");
}

const register = async (req, res) => {
  try {
    let { fullname, password, email } = req.body;

    // ===== sanitize =====
    fullname = (fullname || "").trim();
    email = (email || "").trim().toLowerCase();
    password = password || "";

    // ===== validate =====
    if (!fullname || !password || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (fullname.length < 2) {
      return res.status(400).json({ message: "Fullname must be at least 2 characters" });
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{6,}$/;
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        message:
          "Password must be at least 6 characters, contain 1 uppercase letter and 1 special character",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    // ===== check existing =====
    const existing = await UserModel.findOne({ email }).lean();
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // ===== create user =====
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await UserModel.create({
      fullname,
      email,
      password: hashedPassword,
    });

    // ===== create token =====
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res.status(500).json({ message: "JWT_SECRET is not set" });
    }

    const token = jwt.sign(
      { userId: user._id.toString(), email: user.email },
      secret,
      { expiresIn: expiresIn },
    );

    // ===== set cookie (AUTO LOGIN) =====
    res.cookie("jwt", token, {
      httpOnly: true,                // JS อ่านไม่ได้ (ปลอดภัย)
      secure: process.env.NODE_MODE !== "development", // XSS ป้องกัน
      sameSite: "lax",               // CSRF ป้องกัน
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 วัน
    });

    // ===== response =====
    return res.status(201).json({
      message: "User created and logged in successfully",
      user: {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
      },
    });
  } catch (err) {
    console.error(err);

    if (err?.code === 11000) {
      return res.status(400).json({ message: "Email already exists" });
    }

    return res.status(500).json({
      message: "Internal server error",
      error: err?.message,
    });
  }
};


const login = async (req, res) => {
  try {
    let { email, password } = req.body;

    email = (email || "").trim().toLowerCase();
    password = password || "";

    // ===== validate =====
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const userDoc = await UserModel.findOne({ email });
    if (!userDoc) {
      return res.status(404).json({ message: "User not found" });
    }

    const isPasswordMatch = await bcrypt.compare(password, userDoc.password);
    if (!isPasswordMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // ===== create token =====
    const token = jwt.sign(
      {
        userId: userDoc._id.toString(),
        email: userDoc.email,
      },
      process.env.JWT_SECRET,
      { expiresIn }
    );

    // ===== set cookie (LOGIN) =====
    res.cookie("jwt", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // ===== response =====
    return res.status(200).json({
      message: "Login successfully",
      user: {
        id: userDoc._id,
        fullname: userDoc.fullname,
        email: userDoc.email,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};



module.exports = {
  register,
  login,
};