import Container from "./Container";
import TaskCreateForm from "./TaskCreateForm";
import TaskList from "./TaskList";

const TaskManagerApp = () => {
  return (
    <Container className=" container mx-auto flex flex-col min-h-screen gap-5 ">
        <h1 className=" text-stone-600 font-bold text-2xl">Task Manage</h1>
      <TaskCreateForm />
      <TaskList />
    </Container>
  );
};

export default TaskManagerApp;
