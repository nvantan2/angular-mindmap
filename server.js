import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('./')); // Serve frontend files

// Gemini Setup
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey || apiKey.includes('your_gemini_api_key')) {
  console.warn("⚠️  GEMINI_API_KEY is invalid or missing in .env file!");
}

const genAI = new GoogleGenerativeAI(apiKey || '');
const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

app.post('/api/prompt', async (req, res) => {
  const { prompt, context } = req.body;

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ error: "GEMINI_API_KEY is not set in backend." });
  }

  try {
    const systemPrompt = `Bạn là một chuyên gia Angular. Hãy giải thích và cung cấp ví dụ code chất lượng cao cho câu hỏi sau. 
    Sử dụng Markdown để format code. Ngôn ngữ trả về là tiếng Việt.
    Bối cảnh hiện tại: ${context || 'Kiến thức Angular chung'}.`;

    const result = await model.generateContent([systemPrompt, prompt]);
    const response = await result.response;
    const text = response.text();

    res.json({ text });
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Lỗi khi gọi Gemini API. Vui lòng thử lại." });
  }
});

app.listen(port, () => {
  console.log(`🚀 Mindmap Server running at http://localhost:${port}`);
  if (!process.env.GEMINI_API_KEY) {
    console.warn("⚠️  GEMINI_API_KEY missing! Create a .env file and add your key.");
  }
});
