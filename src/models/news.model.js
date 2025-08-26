import { Schema , model } from 'mongoose'
import { createSlug } from '../utils/createSlug.util';
import { formatDate } from '../utils/formateData.util';

const newsSchema = new Schema({
    title: {type: String, required: [true, 'Must specify a title'], trim: true},
    source: {type: String, required: [true, 'Must specify a source'], trim: true},
    cover: {type: String, required: [true, 'Must have a cover image']},
    article: {type: String, required: [true, 'Must have an article'], trim: true},
    subtitle: {type: String, trim: true},
    summary: {type: String, trim: true},
    author: {type: Schema.Types.ObjectId, ref: 'User'},
    language: {type: String, trim: true , default: 'en'},
    slug: {type: String,lowercase: true,trim: true,required: [true, 'Must specify a slug'],index: true,unique: true},
    url: {type: String, required: [true, 'Must specify a url']},
    countSaves: {type: Number, default: 0},
    saves: [{type: Schema.Types.ObjectId, ref: 'User' , required: true}],
    likes: {type: Number, default: 0 , min: 0},
    dislikes: {type: Number, default: 0 , min: 0},
    countIgnores: {type: Number, default: 0},
    ignores: [{type: Schema.Types.ObjectId, ref: 'User' , required: true}],
    views: {type: Number, default: 0},
    date: {type: String, trim: true},
    published: {type: Boolean, default: false},
    deleted: {type: Boolean, default: false},
    hidden: {type: Boolean, default: false},
    keywords: [{type: String}],
    tags: [{type: String}],
    exclusiveContent: {type: Boolean, default: false},
    comments: [{type: Schema.Types.ObjectId, ref: 'Comment'}],
    trendingVal: {type: Number, min: 0, default: 0, index: true},
},{
    timestamps: true
})

newsSchema.pre('save', function(next){
    if(this.isModified('title')) {
        this.slug = createSlug(this.title);
        this.url = `https://newsTempestDemiGod.com/notice/${this.slug}`;
    }
    if(this.isNew){
        this.date = formatDate(this.createdAt);
    }
    next();
})

export default model('News', newsSchema)