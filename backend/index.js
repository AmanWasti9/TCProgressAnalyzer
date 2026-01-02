import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { fetchTaigaTask } from "./taigaService.js";
import { buildPrompt } from "./promptBuilder.js";
import { analyzeWithLLM } from "./llmService.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/analyze-task", async (req, res) => {
  try {
    const taskData = await fetchTaigaTask();
    const prompt = buildPrompt(taskData);
    const analysis = await analyzeWithLLM(prompt);

    res.json({
      success: true,
      analysis
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Backend running on http://localhost:${PORT}`)
);
