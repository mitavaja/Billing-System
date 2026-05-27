import User from "../models/User.js";
import jwt from "jsonwebtoken";
import { generateOTP } from "../utils/generateOTP.js";
import { sendEmail } from "../utils/sendEmail.js";


// ✅ SEND OTP
export const sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const normalizedEmail = email.toLowerCase();

    // Generate OTP
    const otp = generateOTP();
    console.log(`OTP for ${email}: ${otp}`); // For testing purposes

    // Expiry (5 minutes)
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

    // Check if user exists
    let user = await User.findOne({ email: normalizedEmail });

    if (user) {
      user.otp = otp;
      user.otpExpiry = otpExpiry;
    } else {
      user = new User({
        email: normalizedEmail,
        otp,
        otpExpiry,
        isVerified: false,
      });
    }

    await user.save();

    // Send Email
    const emailSent = await sendEmail(
      email,
      "🏨 Your Hotel Restaurant Login OTP",
      `Your OTP is ${otp}. It will expire in 5 minutes.`,
      otp
    );
    
    if (!emailSent) {
      console.log(`\n${'='.repeat(50)}`);
      console.log(`📧 EMAIL NOT SENT - DEMO MODE ACTIVE`);
      console.log(`${'='.repeat(50)}`);
      console.log(`Email: ${email}`);
      console.log(`OTP: ${otp}`);
      console.log(`${'='.repeat(50)}\n`);
    }

    res.json({ message: "OTP sent to email" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};



// ✅ VERIFY OTP
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    console.log(`Verifying OTP for ${email}: ${otp}`);

    if (!email || !otp) {
      return res.status(400).json({ message: "Email & OTP required" });
    }

    const normalizedEmail = email.toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });
    console.log('User found:', user ? 'yes' : 'no');

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    console.log('Stored OTP:', user.otp, 'Expiry:', user.otpExpiry);

    // Check OTP match
    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // Check expiry
    if (user.otpExpiry < new Date()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    // Mark verified
    user.isVerified = true;
    user.otp = null;
    user.otpExpiry = null;

    await user.save();

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        email: user.email,
      },
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};