
const mongoose = require('mongoose')
const marked = require('marked')
const slugify = require('slugify')
const createDOMPurify = require('dompurify')
const { JSDOM } = require('jsdom')

// Initialize DOMPurify
const window = new JSDOM('').window
const DOMPurify = createDOMPurify(window)

const articleSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    markdown: {
        type: String,
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    },

    slug: {
        type: String,
        required: true,
        unique: true
    },

    sanitizedHtml: {
        type: String,
        required: true
    }
})

// Generate slug and sanitize Markdown
articleSchema.pre('validate', function() {
    if (this.title) {
        this.slug = slugify(this.title, {
            lower: true,
            strict: true
        })
    }

    if (this.markdown) {
        const rawHtml = marked.parse(this.markdown)
        this.sanitizedHtml = DOMPurify.sanitize(rawHtml)
    }
})

module.exports = mongoose.model('Article', articleSchema)

