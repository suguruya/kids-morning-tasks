import type { Task } from '../types';

interface TaskButtonProps {
  task: Task;
  completed: boolean;
  onToggle: () => void;
}

const TaskButton = ({ task, completed, onToggle }: TaskButtonProps) => {
  return (
    <button
      className={`task-button ${completed ? 'completed' : ''}`}
      onClick={onToggle}
      type="button"
    >
      <span className="task-icon" aria-hidden>
        {task.icon}
      </span>
      <span className="task-title">{task.title}</span>
      <span className="task-status">{completed ? 'できた！' : 'がんばる'}</span>
    </button>
  );
};

export default TaskButton;
