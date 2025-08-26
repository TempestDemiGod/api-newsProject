import { model, Schema } from "mongoose";
import { roles } from "../utils/globalVars.util.js";



const userSchema = new Schema({
    username: {type: String, required: [true, 'Must specify a username'], trim: true, unique: true, index: true},
    email: {type: String, required: [true, 'Must specify an email'], trim: true, unique: true, index: true},
    password: {type: String, required: [true, 'Must specify a password'], trim: true},
    name: {type: String, required: [true, 'Must specify a name'], trim: true},
    lastname: {type: String, required: [true, 'Must specify a lastname'], trim: true},
    fullname: {type: String, required: [true, 'Must specify a fullname'], trim: true},
    profilePicture: {type: String, trim: true, default: ''},
    active: {type: Boolean, default: true},
    role: {type: String, enum: roles, default: 'user'}
},{
    timestamps: true
})

userSchema.pre('save', function(next){
    this.fullname = `${this.name} ${this.lastname}`;
    next();
})

export default model('User', userSchema)