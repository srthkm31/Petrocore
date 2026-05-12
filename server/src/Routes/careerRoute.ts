import express from "express";
import multer from "multer";
import transporter from "../transporter";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

router.post("/resume", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume file is required",
      });
    }

    await transporter.sendMail({
      from: `"Petrocore Workforce Solutions" <${process.env.SMTP_USER}>`,
      to: "itssrthk2312@gmail.com",
      subject: `New Resume Submission - ${req.file.originalname}`,
      html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2 style="margin:0; color:#111;">New Resume Submission</h2>
        <p style="color:#555; margin-top:10px;">
          A candidate has submitted a resume through the Petrocore careers page.
        </p>
      </div>
    `,
      attachments: [
        {
          filename: req.file.originalname,
          content: req.file.buffer,
        },
      ],
    });

    return res.status(200).json({
      success: true,
      message: "Resume submitted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to submit resume",
    });
  }
});

export default router;
