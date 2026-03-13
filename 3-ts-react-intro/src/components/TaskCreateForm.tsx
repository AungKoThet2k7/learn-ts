import { Plus } from "lucide-react";
import Button from "./Button";
import { useState, type ChangeEvent, type KeyboardEvent } from "react";
import useTaskStore from "../stores/useTaskStore";

const TaskCreateForm = () => {
  const [text, setText] = useState<string>("");
  const { storeTask } = useTaskStore();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      setText(e.target.value);
  }

  const handleClick = () => {
    storeTask(text);
    setText("");
  }

  const handleEnter = (e: KeyboardEvent<HTMLInputElement>) => {
    if(e.key === "Enter") {
      storeTask(e.currentTarget.value)
    }
  }

  return (
    <div className={`mb-5 border-2 border-stone-500 p-5 flex gap-5`}>
      <input onKeyUp={handleEnter} onChange={handleChange} className=" focus:outline-0 w-full text-stone-500" />
      <Button onClick={handleClick} variant="solid">
        <Plus />
      </Button>
    </div>
  );
};

export default TaskCreateForm;
