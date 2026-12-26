const mongoose = require('mongoose');

const imgPostSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
        imageUrl: {
        type: String
    }
})

const ImgPost = mongoose.model('ImgPost', imgPostSchema);

module.exports = ImgPost;