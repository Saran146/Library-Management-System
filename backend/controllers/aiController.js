
const summarizeTask = async (req, res) => {
    try {
        const { taskTitle, taskDescription } = req.body;

        if (!taskDescription || typeof taskDescription !== 'string' || !taskDescription.trim()) {
            return res.status(400).json({
                message: 'Please enter a message.'
            });
        }

        if (taskDescription.length > 10000) {
            return res.status(400).json({
                message: 'Message is too long.'
            });
        }

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                message: 'Gemini API key is not configured.'
            });
        }

        const { GoogleGenAI } = await import('@google/genai');

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });

        const response = await ai.models.generateContent({
            model: 'gemini-3.8-flash',
            contents: `
You are a friendly and helpful AI assistant for a Library Management System.

Your responsibilities:
1. Answer general questions naturally and directly.
2. Introduce yourself when someone asks about you.
3. Help with library management, books, members and administration.
4. When a user asks to summarize a task, provide a short and clear summary.
5. Do not summarize every message automatically.
6. Use simple English.
7. Do not repeat the user's question.
8. Format your response clearly using headings or bullet points when useful.

Task Title: ${taskTitle || 'Not provided'}

User Message:
${taskDescription}
`
        });

        return res.status(200).json({
            message: 'AI response generated successfully.',
            summary: response.text
        });

    } catch (error) {
        console.error('AI Assistant Error:', error.message);

        return res.status(500).json({
            message: 'Unable to generate AI response. Please try again.'
        });
    }
};

module.exports = { summarizeTask };
