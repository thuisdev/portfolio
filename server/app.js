// Import
const express = require('express');
const app = express();
const morgan = require('morgan');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')

// Rate Limiter
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 min
    max: 10,
    message: { error: 'Too many requests, please try again later.' }
})

// Middleware
app.use(helmet())
// app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }))
app.use(express.json());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// Routes
const userRouter = require("./routes/userRouter");
const blogsRouter = require("./routes/blogsRouter");
const authRouter = require("./routes/authRouter")

app.use('/api/auth', authLimiter)
app.use("/api/users", userRouter);
app.use("/api/blogs", blogsRouter);
app.use("/api/auth", authRouter)

const cvCandidates = [
    path.join(__dirname, '..', 'client', 'dist', 'Adrian_Thuis_CV.pdf'),
    path.join(__dirname, '..', 'client', 'public', 'Adrian_Thuis_CV.pdf'),
]

app.get('/Adrian_Thuis_CV.pdf', (req, res) => {
    const file = cvCandidates.find((candidate) => fs.existsSync(candidate))
    if (!file) {
        return res.status(404).type('text/plain').send('Not found')
    }
    res.type('application/pdf')
    res.sendFile(file)
})

if (process.env.NODE_ENV === 'production') {
    const distDir = path.join(__dirname, '..', 'client', 'dist')

    app.use(express.static(distDir, {
        setHeaders(res, filePath) {
            if (path.extname(filePath).toLowerCase() === '.pdf') {
                res.setHeader('Content-Type', 'application/pdf')
            }
        },
    }))

    app.get('*', (req, res) => {
        if (path.extname(req.path)) {
            return res.status(404).type('text/plain').send('Not found')
        }
        res.sendFile(path.join(distDir, 'index.html'))
    })
}

module.exports = app