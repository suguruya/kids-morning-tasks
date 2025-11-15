import { useMemo, useState } from 'react';
import LoginScreen from './components/LoginScreen';
import TaskBoard from './components/TaskBoard';
import { useChildSession } from './hooks/useChildSession';
import type { ChildProfile, DailyProgressSummary, Task } from './types';

const formatDateKey = (date: Date) => date.toISOString().slice(0, 10);
const todayKey = () => formatDateKey(new Date());
const yesterdayKey = () => formatDateKey(new Date(Date.now() - 86_400_000));

const rewardMessages = ['やったね！', 'ピカピカスターげっと！', 'すごい！', 'じょうず！'];

const makeId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `task-${Math.random().toString(36).slice(2)}-${Date.now()}`;
};

const toSummary = (
  profile: ChildProfile | null,
  dateKey: string,
  completedTaskIds: string[]
): DailyProgressSummary => {
  const total = profile?.tasks.length ?? 0;
  const completed = profile
    ? profile.tasks.filter((task) => completedTaskIds.includes(task.id)).length
    : 0;
  return { date: dateKey, total, completed };
};

const clampIcon = (icon: string) => {
  if (!icon.trim()) {
    return '⭐️';
  }
  return icon.trim().slice(0, 2);
};

const MAX_TASKS = 7;

const App = () => {
  const { profile, error, login, logout, updateProfile } = useChildSession();
  const [rewardMessage, setRewardMessage] = useState<string | null>(null);

  const today = todayKey();
  const yesterday = yesterdayKey();

  const completedToday = profile?.history[today] ?? [];
  const completedYesterday = profile?.history[yesterday] ?? [];

  const todaySummary = useMemo(
    () => toSummary(profile, today, completedToday),
    [profile, today, completedToday]
  );
  const yesterdaySummary = useMemo(
    () => toSummary(profile, yesterday, completedYesterday),
    [profile, yesterday, completedYesterday]
  );

  const handleToggleTask = (taskId: string) => {
    if (!profile) {
      return;
    }
    let celebrate = false;
    updateProfile((current) => {
      const history = { ...current.history };
      const set = new Set(history[today] ?? []);
      if (set.has(taskId)) {
        set.delete(taskId);
      } else {
        set.add(taskId);
        celebrate = true;
      }
      history[today] = Array.from(set);
      return { ...current, history };
    });
    if (celebrate) {
      const msg = rewardMessages[Math.floor(Math.random() * rewardMessages.length)];
      setRewardMessage(msg);
      setTimeout(() => setRewardMessage(null), 1500);
    }
  };

  const handleAddTask = (title: string, icon: string) => {
    if (!profile) {
      return;
    }
    updateProfile((current) => {
      if (current.tasks.length >= MAX_TASKS) {
        return current;
      }
      const cleanTitle = title.trim().slice(0, 16) || 'あたらしいタスク';
      const nextTask: Task = {
        id: makeId(),
        title: cleanTitle,
        icon: clampIcon(icon),
        order: current.tasks.length,
        createdAt: new Date().toISOString()
      };
      return { ...current, tasks: [...current.tasks, nextTask] };
    });
  };

  const handleDeleteTask = (taskId: string) => {
    if (!profile) {
      return;
    }
    updateProfile((current) => {
      const tasks = current.tasks.filter((task) => task.id !== taskId);
      const historyEntries = Object.fromEntries(
        Object.entries(current.history).map(([date, ids]) => [
          date,
          ids.filter((id) => id !== taskId)
        ])
      );
      const resequenced = tasks.map((task, index) => ({ ...task, order: index }));
      return { ...current, tasks: resequenced, history: historyEntries };
    });
  };

  const handleMoveTask = (taskId: string, direction: 'up' | 'down') => {
    if (!profile) {
      return;
    }
    updateProfile((current) => {
      const sorted = [...current.tasks].sort((a, b) => a.order - b.order);
      const index = sorted.findIndex((task) => task.id === taskId);
      if (index === -1) {
        return current;
      }
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= sorted.length) {
        return current;
      }
      [sorted[index], sorted[targetIndex]] = [sorted[targetIndex], sorted[index]];
      const reOrdered = sorted.map((task, idx) => ({ ...task, order: idx }));
      return { ...current, tasks: reOrdered };
    });
  };

  if (!profile) {
    return (
      <div className="app-shell">
        <LoginScreen onLogin={login} error={error} />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <TaskBoard
        profile={profile}
        completedTaskIds={completedToday}
        onToggleTask={handleToggleTask}
        onAddTask={handleAddTask}
        onDeleteTask={handleDeleteTask}
        onMoveTask={handleMoveTask}
        onLogout={logout}
        todaySummary={todaySummary}
        yesterdaySummary={yesterdaySummary}
        rewardMessage={rewardMessage}
        onRewardHide={() => setRewardMessage(null)}
      />
    </div>
  );
};

export default App;
