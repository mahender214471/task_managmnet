import {
    IsString,
    IsNotEmpty,
    IsEnum,
    IsMongoId,
} from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export enum TaskPriority {
    HIGH = 'high',
    LOW = 'low',
}

export enum TaskStatus {
    ONGOING = 'ongoing',
    COMPLETED = 'completed',
}

export class CreateTaskDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsEnum(TaskPriority)
    priority: TaskPriority;

    @IsEnum(TaskStatus)
    status: TaskStatus;

    @IsMongoId()
    createdBy: string;
}


export class UpdateTaskDto extends PartialType(CreateTaskDto) { }