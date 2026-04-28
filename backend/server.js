const express = require('express');
const config = require('../config');
const userRouter = require('./models/User');
const productRouter = require('./routers/product');

const app = express();
app.use(express.json());
app.use('/api/users', userRouter);
app.use('/api/products', productRouter);

app.get('/', async (req, res) => {
    res.json({
        message: 'Welcome to the API',
        endpoint: '/'
    });
});

app.listen(config.port, () => {
    console.log(`Server is running on http://localhost:${config.port}`);
});