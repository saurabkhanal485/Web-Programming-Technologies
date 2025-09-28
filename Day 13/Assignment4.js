const express = require('express');
const app = express();
const PORT = 3000;


app.use((req, res, next) => {
    
    req.customData = {
        message: 'This data was set by the middleware!',
        timestamp: new Date().toISOString()
    };
    console.log('Middleware executed: Data has been attached to the request object.');
    
    
    next();
});


app.get('/', (req, res) => {
    
    res.json({
        greeting: 'Hello from the final route handler!',
        dataFromMiddleware: req.customData
    });
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
