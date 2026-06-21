import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({
    timestamps: true,
    autoCreate: true,
    autoIndex: true
})
export class User {
    @Prop({ required: true, trim: true })
    name: string;

    @Prop({
        required: true,
        unique: true,
    })
    email: string;

    @Prop({ required: true })
    password: string;

    @Prop({ default: 'active', enum: ['active', 'inactive'] })
    status: string | 'active' | 'inactive'

    @Prop({ required: true, default: false })
    isDelete: boolean
}

export const UserSchema = SchemaFactory.createForClass(User);