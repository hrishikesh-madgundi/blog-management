import mongoose, {Document, Model, Schema} from "mongoose";
import bcrypt from "bcryptjs";

export interface IUser extends Document {
    name: string,
    email: string,
    password: string, 
    role: 'admin' | 'author',
    isActive: boolean,
    comparePassword(candidate: string): Promise<boolean>
}

const userSchema: Schema<IUser> = new Schema<IUser>({
    
    name: {type: String, required: true, trim: true, maxlength: 50},
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    password: { type: String, required: true, minlength: 6, select:false},
    role: {type: String, enum: ['admin', 'author'], required: true, default: 'author'},
},  {timestamps: true})

userSchema.pre('save', async function (){

    if(!this.isModified('password')){return;}

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    } catch (e) {
        throw new Error(`Password hashing has failed`)
    }
});

userSchema.methods.comparePassword = async function (candidate: string){
    return bcrypt.compare(candidate, this.password);
}

const User = (mongoose.models.User as Model<IUser>) || mongoose.model<IUser>('User', userSchema);

export default User;