import { FormEvent, useState } from 'react';
import type { ChildProfile, DailyProgressSummary } from '../types';
import ParentModePanel from './ParentModePanel';
import RewardToast from './RewardToast';
import StatsBanner from './StatsBanner';
import TaskButton from './TaskButton';

interface TaskBoardProps {
  profile: ChildProfile;
  completedTaskIds: string[];
  onToggleTask: (taskId: string) => void;
  onAddTask: (title: string, icon: string) => void;
  onDeleteTask: (taskId: string) => void;
  onMoveTask: (taskId: string, direction: 'up' | 'down') => void;
  onLogout: () => void;
  todaySummary: DailyProgressSummary;
  yesterdaySummary: DailyProgressSummary;
  rewardMessage: string | null;
  onRewardHide: () => void;
}

const TaskBoard = ({
  profile,
  completedTaskIds,
  onToggleTask,
  onAddTask,
  onDeleteTask,
  onMoveTask,
  onLogout,
  todaySummary,
  yesterdaySummary,
  rewardMessage,
  onRewardHide
}: TaskBoardProps) => {
  const [isParentVisible, setParentVisible] = useState(false);
  const [isUnlocked, setUnlocked] = useState(false);
  const [parentPassword, setParentPassword] = useState('');
  const [unlockError, setUnlockError] = useState<string | null>(null);

  const openParent = () => {
    setParentVisible(true);
    setUnlocked(false);
    setParentPassword('');
    setUnlockError(null);
  };

  const closeParent = () => {
    setParentVisible(false);
    setUnlocked(false);
    setParentPassword('');
    setUnlockError(null);
  };

  const handleUnlock = (event: FormEvent) => {
    event.preventDefault();
    if (parentPassword === profile.password) {
      setUnlocked(true);
      setUnlockError(null);
    } else {
      setUnlockError('あそびパスワードが違います');
    }
  };

  return (
    <div className="board">
      <header className="board-header">
        <div>
          <p className="board-kicker">おはよう {profile.name}！</p>
          <h2>きょうの準備</h2>
        </div>
        <div className="header-actions">
          <button className="ghost" type="button" onClick={openParent}>
            🔐 親モード
          </button>
          <button className="ghost" type="button" onClick={onLogout}>
            きりかえ
          </button>
        </div>
      </header>
      <StatsBanner today={todaySummary} yesterday={yesterdaySummary} />
      <section className="task-grid">
        {profile.tasks
          .slice()
          .sort((a, b) => a.order - b.order)
          .map((task) => (
            <TaskButton
              key={task.id}
              task={task}
              completed={completedTaskIds.includes(task.id)}
              onToggle={() => onToggleTask(task.id)}
            />
          ))}
      </section>
      {rewardMessage && (
        <button className="reward-overlay" type="button" onClick={onRewardHide}>
          <RewardToast message={rewardMessage} />
        </button>
      )}
      {isParentVisible && (
        <div className="parent-overlay" role="dialog" aria-modal="true">
          {!isUnlocked ? (
            <form className="parent-lock" onSubmit={handleUnlock}>
              <p className="panel-label">親モード</p>
              <p className="panel-subtext">あそびパスワードを入れてください</p>
              <input
                value={parentPassword}
                onChange={(event) => setParentPassword(event.target.value)}
                type="password"
                placeholder="⭐️⭐️"
                autoFocus
              />
              {unlockError && <p className="form-error">{unlockError}</p>}
              <div className="parent-lock-actions">
                <button className="ghost" type="button" onClick={closeParent}>
                  やめる
                </button>
                <button className="secondary" type="submit">
                  ひらく
                </button>
              </div>
            </form>
          ) : (
            <ParentModePanel
              tasks={profile.tasks}
              onAddTask={onAddTask}
              onDeleteTask={onDeleteTask}
              onMoveTask={onMoveTask}
              onClose={closeParent}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default TaskBoard;
