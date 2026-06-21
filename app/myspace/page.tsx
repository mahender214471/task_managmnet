"use client"
import React, { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import Image from 'next/image'
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator"
import { Typograph } from '@/components/ui/Typography';
import { LogOut, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Field, FieldGroup } from "@/components/ui/field";
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from "@/components/ui/checkbox";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from '@/components/ui/badge';
import { Trash, Edit, CheckCheck, EyeIcon } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

type Task = {
    _id?: string,
    title: string,
    description: string,
    priority: "high" | 'low',
    status: "ongoing" | 'completed',
    date: string,
}

const TaskList = ({ task, handleTaskEdit, handdledeleteTask }: { task: Task, handleTaskEdit: (data: Task) => void, handdledeleteTask: (data: Task) => void }) => {
    return (
        <div className={cn('w-full flex items-center justify-between gap-4 border-[.1px] p-2 rounded-xl', task.priority == 'high' ? 'border-red-300' : 'border-gray-300', task.status == 'completed' ? 'bg-green-50' : 'bg-background')}>
            <div className='flex items-center gap-4'>
                <Checkbox checked={task.status == 'completed'} />
                <div className='flex flex-col'>
                    <Typograph varient='h4'>{task.title}</Typograph>
                    <div className='flex items-center gap-2'>
                        <Typograph varient='small' className='max-w-36 truncate'>{task.description}</Typograph>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="ghost" className='cursor-pointer'>More</Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <Typograph varient='small'>{task.description}</Typograph>
                            </TooltipContent>
                        </Tooltip>
                    </div>
                    <div className='flex items-center gap-2'>
                        <Separator orientation="vertical" />
                        <Badge variant="secondary" className={cn('bg-yellow-300', task?.priority == 'high' ? 'bg-red-400' : 'bg-yellow-300')}>{task.priority}</Badge>
                        <Separator orientation="vertical" />
                        <Badge variant="secondary" className={cn('bg-yellow-300', task?.status == 'ongoing' ? 'bg-yellow-400' : 'bg-green-300')}>{task.status}</Badge>
                        <Separator orientation="vertical" />
                        <Typograph varient='small'>{task.date}</Typograph>
                        <Separator orientation="vertical" />

                    </div>
                </div>
            </div>
            <div className='flex items-center gap-4'>
                {task.status == 'completed' ? (
                    <Button variant="ghost">
                        Undo
                    </Button>
                ) : (<Button>
                    <CheckCheck />
                    Mark as complete
                </Button>)}
                {/* <Button variant="outline">
                    <EyeIcon />
                </Button> */}
                <Button variant="outline" onClick={() => handleTaskEdit(task)}>
                    <Edit />
                </Button>
                <Button className='bg-red-400' onClick={() => handdledeleteTask(task)}>
                    <Trash />
                </Button>
            </div>
        </div>
    )
}

const AddEditFormModal = React.memo(({ open, type, data, closeForm }: { open: boolean, type: 'add' | 'edit', data?: Task | null, closeForm: () => void }) => {
    const [formData, setFormData] = useState<Task>({
        title: data?.title ?? '',
        description: data?.description ?? '',
        priority: data?.priority ?? 'low',
        status: data?.status ?? 'ongoing',
        date: data?.date ?? ""
    });
    const handdleFormChnage = (type: string, value: string) => {
        console.log(type, value)
        setFormData(current => ({ ...current, [type]: value }))
    }
    useEffect(() => {
        let isRun = false
        if (!isRun) {
            setFormData({
                title: data?.title ?? '',
                description: data?.description ?? '',
                priority: data?.priority ?? 'low',
                status: data?.status ?? 'ongoing',
                date: data?.date ?? ""
            })
        }
        return () => { isRun = true }
    }, [data])
    return (
        <Dialog open={open} >
            <form>
                <DialogContent className="sm:max-w-sm" showCloseButton={false}>
                    <DialogHeader>
                        <DialogTitle>{type == 'add' ? 'Add new task' : 'Edit task details'}</DialogTitle>
                    </DialogHeader>
                    <FieldGroup>
                        <Field>
                            <Label >Tittle</Label>
                            <Input placeholder='Make me happy' name='title' value={formData?.title ?? ''} onChange={(e) => handdleFormChnage(e?.target?.name, e?.target?.value)} />
                        </Field>
                        <Field>
                            <Label>Task details</Label>
                            <Textarea className='min-h-40' name='description' value={formData?.description ?? ''} onChange={(e) => handdleFormChnage(e?.target?.name, e?.target?.value)} />
                        </Field>
                        <Field>
                            <div className='flex items-center gap-2'>
                                <Label>This is high priority task ? </Label>
                                <Checkbox checked={formData?.priority == 'high'} name='priority' defaultChecked={formData?.priority == 'high'} onCheckedChange={(e) => handdleFormChnage('priority', formData?.priority == 'low' ? 'high' : 'low')} />
                            </div>
                        </Field>
                    </FieldGroup>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline" onClick={closeForm}>Cancel</Button>
                        </DialogClose>
                        <Button type="submit">Save changes</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    )
});

const DeleteTask = React.memo(({ open, id, closeModal }: { open: boolean, id: string | null | undefined, closeModal: () => void }) => {
    return (
        <Dialog open={open}>
            <DialogContent className="sm:max-w-sm" showCloseButton={false}>
                <DialogHeader>
                    <DialogTitle>
                        Delete task ?
                    </DialogTitle>
                    <DialogDescription>
                        Are you sure to delete this task.Because this action can not we undo
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline" onClick={closeModal}>Cancel</Button>
                    </DialogClose>
                    <Button type="submit" className='bg-red-400'>Delete</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
});

export default function Page() {
    const router = useRouter()
    const [taskForm, setTaskForm] = useState<{ open: boolean, type: 'add' | 'edit', data: Task | null }>({ open: false, type: 'add', data: null });
    const [deleteTaskState, setDeleteTask] = useState<{ open: boolean, id: null | string | undefined }>({ open: false, id: null })
    const tasks: Task[] = [
        {
            _id: '1',
            title: "Design Login Page",
            description:
                "Create a fully responsive login page that works seamlessly across desktop, tablet, and mobile devices. The page should include email and password input fields, validation messages, password visibility toggle functionality, and a modern user interface that aligns with the application's design system.",
            priority: "high",
            status: "ongoing",
            date: "2026-06-19",
        },
        {
            _id: '1',
            title: "Implement User Authentication",
            description:
                "Develop a secure authentication system using JWT tokens for user login and session management. The implementation should include user registration, login, logout, password hashing, token refresh mechanisms, and proper error handling to ensure application security and reliability.",
            priority: "high",
            status: "ongoing",
            date: "2026-06-20",
        },
        {
            _id: '1',
            title: "Create Dashboard UI",
            description:
                "Build a comprehensive dashboard interface that provides users with an overview of their activities, statistics, and recent updates. The dashboard should include charts, summary cards, navigation elements, and responsive layouts to ensure a smooth user experience across all devices.",
            priority: "high",
            status: "completed",
            date: "2026-06-15",
        },
        {
            _id: '1',
            title: "Setup Database",
            description:
                "Configure the MongoDB database environment, create necessary collections and indexes, and establish proper database connections. The setup should include schema design, validation rules, backup strategies, and optimization techniques to support application scalability and performance.",
            priority: "high",
            status: "completed",
            date: "2026-06-14",
        },
        {
            _id: '1',
            title: "Add Task Management Module",
            description:
                "Develop a complete task management system that allows users to create, edit, delete, assign, and track tasks efficiently. The module should support filtering, sorting, search functionality, task prioritization, due dates, and status updates while maintaining a user-friendly interface.",
            priority: "high",
            status: "ongoing",
            date: "2026-06-21",
        },
        {
            _id: '1',
            title: "Write API Documentation",
            description:
                "Prepare detailed API documentation covering all available endpoints, request parameters, response formats, authentication requirements, and usage examples. The documentation should be generated using Swagger and kept up to date for developers and third-party integrations.",
            priority: "low",
            status: "ongoing",
            date: "2026-06-22",
        },
        {
            _id: '1',
            title: "Optimize Database Queries",
            description:
                "Analyze existing database queries to identify performance bottlenecks and implement optimizations. This includes creating indexes, reducing unnecessary database calls, improving aggregation pipelines, and ensuring faster response times for frequently accessed data.",
            priority: "low",
            status: "completed",
            date: "2026-06-10",
        },
        {
            _id: '1',
            title: "Add Email Notifications",
            description:
                "Implement an automated email notification system that informs users about important events such as task assignments, status changes, deadlines, and account activities. The solution should support customizable templates, scheduling, and reliable email delivery tracking.",
            priority: "low",
            status: "ongoing",
            date: "2026-06-23",
        },
        {
            _id: '1',
            title: "Perform Application Testing",
            description:
                "Conduct extensive testing of all application features, including unit testing, integration testing, and end-to-end testing. The testing process should identify bugs, validate business requirements, ensure cross-browser compatibility, and improve overall application quality.",
            priority: "high",
            status: "ongoing",
            date: "2026-06-24",
        },
        {
            _id: '1',
            title: "Deploy Application",
            description:
                "Prepare and deploy the application to the production environment using a reliable deployment pipeline. This includes server configuration, environment variable management, security hardening, monitoring setup, and post-deployment verification to ensure system stability.",
            priority: "high",
            status: "completed",
            date: "2026-06-12",
        },
    ];
    const handdleAddtask = () => setTaskForm({ open: true, type: 'add', data: null });
    const handdleCloseForm = () => setTaskForm(curent => ({ ...curent, open: false }));
    const handleTaskEdit = useCallback((data: Task) => setTaskForm({ open: true, type: "edit", data }), [taskForm])
    const handdledeleteTask = (data: Task) => setDeleteTask(current => ({ ...current, open: true, id: data?._id }))
    const handdleCloseDeleteTask = () => setDeleteTask({ open: false, id: null })
    return (
        <section className='w-full flex flex-col gap-2'>
            <header className='sticky top-0 z-50 flex w-full items-center justify-between border-b bg-background p-4'>
                <div className='flex items-center'>
                    <Image src="/logo.svg" height={150} width={150} alt='logo' />
                    <Separator orientation="vertical" className="mr-2 h-6" />
                </div>
                <div className='flex items-center gap-2'>
                    <Typograph varient='small'>Mahender</Typograph>
                    <Avatar>
                        <AvatarImage>
                            <Image src="/logo.svg" height={50} width={50} alt='logo' />
                        </AvatarImage>
                    </Avatar>
                    <Button onClick={() => router.push('/')}>
                        <LogOut />
                    </Button>
                </div>
            </header>
            <main className='w-full flex flex-col gap-4 p-4'>
                <div className='w-full flex items-center justify-between'>
                    <div>
                        <Typograph varient='h1'>My taks</Typograph>
                        <Typograph varient='p'>Manage you daily task</Typograph>
                    </div>
                    <div className='flex items-center gap-2'>
                        <Input placeholder='Serach'></Input>
                        <Select>
                            <SelectTrigger className="w-full max-w-48">
                                <SelectValue placeholder="Filter task with priority" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Status</SelectLabel>
                                    <SelectItem value="All">All</SelectItem>
                                    <SelectItem value="high">High</SelectItem>
                                    <SelectItem value="low">Low</SelectItem>

                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <Select>
                            <SelectTrigger className="w-full max-w-48">
                                <SelectValue placeholder="Filter task with status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Priority</SelectLabel>
                                    <SelectItem value="All">All</SelectItem>
                                    <SelectItem value="ongoing">Ongoing</SelectItem>
                                    <SelectItem value="completed">Completed</SelectItem>

                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <Button onClick={handdleAddtask}>
                            <PlusCircle /> Add new task
                        </Button>
                    </div>
                </div>
                <Card className='w-full overflow-auto'>
                    <CardContent className='flex flex-col gap-2'>
                        {tasks?.map((data, key) => (<TaskList task={data} handleTaskEdit={handleTaskEdit} handdledeleteTask={handdledeleteTask} key={key} />))}
                    </CardContent>
                </Card>
                <Pagination>
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious href="#" />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#">1</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#" isActive>
                                2
                            </PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#">3</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationEllipsis />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationNext href="#" />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </main>
            <AddEditFormModal open={taskForm.open} type={taskForm.type} data={taskForm.data} closeForm={handdleCloseForm} />
            <DeleteTask open={deleteTaskState.open} id={deleteTaskState.id} closeModal={handdleCloseDeleteTask} />
        </section>
    )
}
