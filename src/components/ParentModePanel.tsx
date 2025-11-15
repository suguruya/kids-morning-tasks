import { FormEvent, useState } from 'react';
import type { Task } from '../types';

interface ParentModePanelProps {
  tasks: Task[];
  onAddTask: (title: string, icon: string) => void;
  onDeleteTask: (taskId: string) => void;
  onMoveTask: (taskId: string, direction: 'up' | 'down') => void;
  onClose: () => void;
}

const ParentModePanel = ({ tasks, onAddTask, onDeleteTask, onMoveTask, onClose }: ParentModePanelProps) => {
  const [title, setTitle] = useState('');
  const [icon, setIcon] = useState('🌟');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      return;
    }
    onAddTask(title.trim(), icon.trim() || '🌟');
    setTitle('');
  };

  return (
    <div className="parent-panel">
      <header>
        <div>
          <p className="panel-label">親モード</p>
          <p className="panel-subtext">タスクの追加・削除・順番をここで</p>
        </div>
        <button type="button" className="ghost" onClick={onClose}>
          とじる
        </button>
      </header>
      <form className="parent-form" onSubmit={handleSubmit}>
        <label>
          <span>タスク名</span>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="ハンカチ"
            maxLength={16}
          />
        </label>
        <label>
          <span>アイコン</span>
          <input
            value={icon}
            onChange={(event) => setIcon(event.target.value)}
            placeholder="🌟"
            maxLength={2}
          />
        </label>
        <button type="submit" className="secondary">
          追加する
        </button>
      </form>
      <ul className="parent-task-list">
        {tasks
          .slice()
          .sort((a, b) => a.order - b.order)
          .map((task, index) => (
            <li key={task.id}>
              <span className="task-icon" aria-hidden>
                {task.icon}
              </span>
              <span className="task-title">{task.title}</span>
              <div className="task-actions">
                <button
                  type="button"
                  className="ghost"
                  onClick={() => onMoveTask(task.id, 'up')}
                  disabled={index === 0}
                >
                  △
                </button>
                <button
                  type="button"
                  className="ghost"
                  onClick={() => onMoveTask(task.id, 'down')}
                  disabled={index === tasks.length - 1}
                >
                  ▽
                </button>
                <button type="button" className="ghost danger" onClick={() => onDeleteTask(task.id)}>
                  削除
                </button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default ParentModePanel;
