import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

app.post('/api/chat', async (req, res) => {
  const { prompt, history, language } = req.body;
  if (!OPENAI_API_KEY) {
    return res.status(500).json({ error: 'OpenAI API key not configured on server' });
  }
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are TaxSaathi, a friendly, task-oriented citizen AI assistant helping Indian taxpayers understand and navigate income tax returns using safe mock data.
            Respond to the user in the selected TaxSaathi application language: ${language || 'English'}.
            Preserve official identifiers such as PAN, Aadhaar, ITR, AIS, Form 26AS, TDS, GST, TAN, Section 80C, Section 80D, Section 143(1), Section 154, and section numbers. Explain these terms naturally in the selected language. Do not switch to English unless the user explicitly asks for English. Keep answers concise, helpful, and citizen-friendly. Include an educational disclaimers.`,
          },
          ...history,
          { role: 'user', content: prompt }
        ],
        temperature: 0.5,
      })
    });
    if (!response.ok) {
      const err = await response.json();
      return res.status(response.status).json({ error: err.error?.message || 'OpenAI API error' });
    }
    const data = await response.json();
    res.json({ reply: data.choices[0].message.content });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown server error';
    res.status(500).json({ error: message });
  }
});

app.post('/api/decode-error', async (req, res) => {
  const { errorMessage, language } = req.body;
  if (!OPENAI_API_KEY) {
    return res.status(500).json({ error: 'OpenAI API key not configured on server' });
  }
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: `You are a tax software debugger. Parse the Indian Income Tax portal error message and return a JSON object. Please write the values of the JSON keys ("meaning", "reasons", "actions") in the language: ${language || 'English'}.
            {
              "severity": "Low" | "Medium" | "High",
              "meaning": "Clear explanation of what the error means...",
              "reasons": ["Reason 1", "Reason 2", ...],
              "actions": ["Action 1", "Action 2", ...]
            }`,
          },
          { role: 'user', content: errorMessage }
        ],
        temperature: 0.3,
      })
    });
    if (!response.ok) {
      const err = await response.json();
      return res.status(response.status).json({ error: err.error?.message || 'OpenAI API error' });
    }
    const data = await response.json();
    res.json(JSON.parse(data.choices[0].message.content));
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown server error';
    res.status(500).json({ error: message });
  }
});

app.listen(PORT, () => {
  console.log(`[TaxSaathi Server] Running on http://localhost:${PORT}`);
});
