const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();

app.use(cors()); // للسماح لـ Firebase بالوصول للسيرفر
app.use(express.json());

// الرابط الأساسي للباك إيند الخاص بك (C#)
const TARGET_URL = "http://myguideapi.runasp.net";

app.all('*', async(req, res) => {
    try {
        const response = await axios({
            method: req.method,
            url: `${TARGET_URL}${req.url}`,
            data: req.body,
            headers: req.headers
        });
        res.status(response.status).send(response.data);
    } catch (error) {
        res.status(error.response ? error.response.status || 500).send(error.response ? error.response.data || "Proxy Error" : "Proxy Error");
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));