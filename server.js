const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));

app.get('/check', async (req, res) => {
    const url = req.query.url;
    try {
        const response = await fetch(url);
        const isDown = response.status !== 200;
        res.json({ isDown });
    } catch (error) {
        res.json({ isDown: true });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
