const express = require("express");
const router = express.Router();
const QRCode = require("qrcode");

const Website = require("../models/Website");

router.put("/website", async (req, res) => {
  try {
    const { websiteUrl } = req.body;

    if (!websiteUrl) {
      return res.status(400).json({
        message: "website URL is required",
      });
    }
    let website = await Website.findOne();
    if (website) {
      website.websiteUrl = websiteUrl;
      await website.save();
    } else {
      website = await Website.create({ websiteUrl });
    }
    res.status(200).json({
      message: "website Url saved successfully",
      website,
    });
  } catch (error) {
    res.status(500).json({
      message: "server error",
      error: error.message,
    });
  }
});

router.get("/website", async (req, res) => {
  try {
    const website = await Website.findOne();

    if (!website) {
      return res.status(404).json({
        message: "Website URL not found",
      });
    }

    res.status(200).json(website);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

router.get("/redirect", async (req, res) => {
  try {
    const website = await Website.findOne();

    if (!website) {
      return res.status(404).send("Website URL not found");
    }

    res.redirect(website.websiteUrl);
  } catch (error) {
    res.status(500).send("Server error");
  }
});

router.get("/generate", async (req, res) => {
  try {
    const backendUrl = process.env.BACKEND_URL || "http://localhost:5000";

    const redirectUrl = `${backendUrl}/api/qr/redirect`;

    const qrCodeImage = await QRCode.toDataURL(redirectUrl);

    res.status(200).json({
      message: "QR code generated successfully",
      qrCode: qrCodeImage,
    });
  } catch (error) {
    res.status(500).json({
      message: "QR code generation failed",
      error: error.message,
    });
  }
});

module.exports = router;
