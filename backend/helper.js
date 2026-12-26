const express = require('express');
const router = express.Router();
const multer = require('multer');
const pdf = require('pdf-parse');
console.log("PDF type:", typeof pdf); 
console.log("PDF content:", pdf);
const { GoogleGenerativeAI } = require('@google/generative-ai');

const upload = multer({ storage: multer.memoryStorage() });
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post('/', upload.single('resume'), async (req, res) => {
  try {
    const { jobDescription } = req.body;
    const resumeBuffer = req.file.buffer;

    const pdfData = await pdf(resumeBuffer);
    const resumeText = pdfData.text;

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    // Explicitly asking for raw JSON prevents Gemini from adding conversational filler
    const prompt = `
      You are an expert HR recruiter. Analyze the following resume against the job description.
      Output ONLY a valid JSON object with the following keys:
      {
        "matchScore": number (0-100),
        "matchedSkills": ["string", "string"],
        "missingSkills": ["string", "string"],
        "missingKeywords": ["string", "string"],
        "summary": "string",
        "suggestions": ["string", "string", "string"]
      }
      
      Resume: ${resumeText}
      Job Description: ${jobDescription}
    `;

    const result = await model.generateContent(prompt);
    let text = result.response.text();

    // 1. Remove Markdown code block formatting if Gemini includes them
    const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();

    // 2. Parse into a JSON object
    const jsonResponse = JSON.parse(cleanedText);

    // 3. Send the object back
    res.json({ analysis: jsonResponse });
    
  } catch (error) {
    console.error("Analysis Error:", error);
    res.status(500).json({ error: "Failed to generate or parse analysis" });
  }
});

module.exports = router;
