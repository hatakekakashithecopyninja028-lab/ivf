import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    // admin credentials
    if (
      email === "admin@gmail.com" &&
      password === "123456"
    ) {

      const token = jwt.sign(
        {
          role: "admin",
          email,
        },
        "SECRET_KEY",
        {
          expiresIn: "7d",
        }
      );

      return res.status(200).json({
        success: true,
        message: "Login Successful",
        token,
      });
    }

    res.status(401).json({
      success: false,
      message: "Invalid Email or Password",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

});

export default router;