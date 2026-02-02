import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/jarvis");

// Schema
const commandSchema = new mongoose.Schema({
  text: String,
  date: { type: Date, default: Date.now }
});

const Command = mongoose.model("Command", commandSchema);

// Jarvis API
app.post("/api/jarvis", async (req, res) => {
  const { command } = req.body;

  await Command.create({ text: command });

  let reply = "I didn't understand.";

  if (command.toLowerCase().includes("hello"))
    reply = "Hello Deepak 👋";

  if (command.toLowerCase().includes("time"))
    reply = `Current time is ${new Date().toLocaleTimeString()}`;

  res.json({ reply });
});

app.listen(5000, () =>
  console.log("Jarvis backend running on 5000")
);
