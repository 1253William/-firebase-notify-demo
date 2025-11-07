const express = require("express");
const dotenv = require("dotenv");
const admin = require("firebase-admin");
const serviceAccount = require("./firebase-service-account.json");

dotenv.config();

const app = express();
app.use(express.json());

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount.default || serviceAccount),
});

// Test route
app.get("/health", (req, res) => {
  res.json({ message: "Firebase Notification API is live" });
});

// Send notification route
app.post("/send-notification", async (req, res) => {
  const { token, title, body } = req.body;

  if (!token || !title || !body) {
    return res.status(400).json({ error: "token, title, and body are required" });
  }

  const message = {
    token,
    notification: { title, body },
    android: {
      notification: { sound: "default" },
    },
    apns: {
      payload: { aps: { sound: "default" } },
    },
  };

  try {
    const response = await admin.messaging().send(message);
    console.log("Notification sent:", response);

    res.json({
         success: true, 
         message: "Notification sent successfully",
         response });

  } catch (error) {
    console.error("Error sending notification:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
