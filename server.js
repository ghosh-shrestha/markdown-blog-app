
const express = require('express')
const mongoose = require('mongoose')
const Article = require('./models/article')
const articleRouter = require('./routes/articles')
const methodOverride = require('method-override')
const app = express()

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/blog')
    .then(() => {
        console.log('Connected to MongoDB')
    })
    .catch(err => {
        console.log('MongoDB connection error:', err)
    })

// Set EJS as view engine
app.set('view engine', 'ejs')

// Middleware
app.use(express.urlencoded({ extended: false }))
app.use(methodOverride('_method'))

// Home route - Display all articles
app.get('/', async (req, res) => {
    try {
        const articles = await Article.find().sort({
            createdAt: 'desc'
        })

        res.render('articles/index', {
            articles: articles
        })

    } catch (err) {
        console.log(err)
        res.status(500).send('Error loading articles')
    }
})

// Article routes
app.use('/articles', articleRouter)

// Start server
app.listen(5000, () => {
    console.log('Server started on port 5000')
})

