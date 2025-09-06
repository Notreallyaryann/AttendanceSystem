import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./utils/db.js"; 

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test 
app.get("/", (req, res) => {
  res.send("Server is running");
});


const startServer = async () => {
  try {
    await db(); // connect to MongoDB
    app.listen(PORT, () => {
      console.log(`App is listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to DB", error);
    process.exit(1); // stop the server
  }
};

startServer();


