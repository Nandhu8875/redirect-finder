
const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

app.post('/resolve', async (req, res) => {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: 'URL is required' });

    try {
        const response = await axios.get(url, {
            maxRedirects: 10,
            headers: { 'User-Agent': 'Mozilla/5.0' },
            validateStatus: status => status >= 200 && status < 400
        });
        res.json({ finalUrl: response.request.res.responseUrl });
    } catch (error) {
        res.json({ error: 'Failed to fetch URL' });
    }
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
