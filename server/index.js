const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const config = require('./Database/config');
const PORT = 8085;
const cors = require('cors')
const session = require('express-session');
const path = require('path')
const cartRoutes = require('./Routes/route');

const allowedOrigins = ['*'];

// Correct CORS config
const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
};

// ✅ Apply CORS properly
app.use(cors(corsOptions));

app.use("/uploads", express.static(path.join(__dirname,'..', "uploads")));

app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use(require('./Routes/route'));
app.use(require('../server/AdminRoute/route'));

app.use(session({
    key: 'session_cookie_name',
    secret: 'your_secret_key',
    // store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
}));

app.use('/cart', cartRoutes);

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Server is healthy!',
        timestamp: new Date().toISOString(),
    });
});

app.use((req, res, next) => {
    console.log('Session:', req.session); // Log the session object
    next();
});

// run website frontend
app.listen(PORT, (req, res) => {
    console.log('http://' + config.DB_HOST + ':' + PORT);
});
