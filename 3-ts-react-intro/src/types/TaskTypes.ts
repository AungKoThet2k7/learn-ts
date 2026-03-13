export type TaskType = {
    id: number;
    title: string;
    isCompleted: boolean;
}

export type TaskListType = Array<TaskType>;