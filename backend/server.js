import express from 'express';
import cors from 'cors';
import { fetchGptResponse } from './gpt.js';
import calendarRoutes from './routes/calendarRoutes.js';
import screenshotRoutes from './routes/screenshotRoutes.js';





const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/calendar', calendarRoutes);

app.post('/gpt', async (req, res) => {
  const { prompt } = req.body;
  try {
    const result = await fetchGptResponse(prompt);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: 'GPT API call failed' });
  }
});

app.use('/screenshot', screenshotRoutes);

app.use('/screen', screenshotRoutes);


app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
