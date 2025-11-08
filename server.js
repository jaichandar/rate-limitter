const express = require('express')
const morgan = require('morgan');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const app = express();

const PORT = process.env.PORT || 4000;

const limiter = rateLimit({
    max: 5, // Max 100 requests
    windowMs: 15 * 60 * 1000, // within 15 minutes 
    message: "Too many requests from this IP, please try again after 15 minutes."
});

app.use(limiter);
app.use(cors());
app.use(morgan('dev'));

app.get('/products', async(req, res) => {
    try {
        const data = await (await fetch('https://dummyjson.com/products', { method: 'GET' })).json();
        res.json({ succes: true, data });
    } catch (error) {
        res.json({ success: false, error });
    }
})

app.listen(PORT, () => {
    console.log(`Application Running on PORT: ${PORT}`);
})