import { Trash } from "lucide-react";
import Button from "./Button";
import type { TaskType } from "../types/TaskTypes";
import type { FC } from "react";
import useTaskStore from "../stores/useTaskStore";

type TaskItemProType = {
  task: TaskType;
};

const TaskItem: FC<TaskItemProType> = ({ task :{id, title, isCompleted}}) => {

  const {completeTask, deleteTask} = useTaskStore();

  const handleComplete = () => {
    completeTask(id);
  };

  const handleDelete = () => {
    deleteTask(id);
  };

  return (
    <div className={` border-2 border-stone-500 p-5 flex gap-5`}>
      <input onChange={handleComplete} className="" type="checkbox" checked={isCompleted} />
      <p>{title}</p>
      <Button onClick={handleDelete} variant="plane" className=" ms-auto">
        <Trash className="size-4" />
      </Button>
    </div>
  );
};

export default TaskItem;
