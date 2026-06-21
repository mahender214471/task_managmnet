import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, Mongoose, ObjectId } from 'mongoose';

export type TaskDocument = HydratedDocument<Task>;

@Schema({
    timestamps: true,
    autoCreate: true,
    autoIndex: true
})

export class Task {
    @Prop({ required: true, trim: true })
    tittle: string;

    @Prop({
        required: true,
        trim: true
    })
    discription: string;

    @Prop({ required: true, trim: true, enum: ['high', 'low'], default: "high" })
    priority: string | 'high' | 'low';

    @Prop({ required: true, trim: true, enum: ['ongoing', 'completed'], default: 'completed' })
    status: string | 'ongoing' | 'completed';

    @Prop({ required: true, ref: 'user' })
    createdBy: mongoose.Types.ObjectId

    @Prop({ required: true, default: false })
    isDelete: boolean
}

export const TaskSchema = SchemaFactory.createForClass(Task);