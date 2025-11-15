import type { DailyProgressSummary } from '../types';

interface StatsBannerProps {
  today: DailyProgressSummary;
  yesterday: DailyProgressSummary;
}

const StatsBanner = ({ today, yesterday }: StatsBannerProps) => {
  const todayRate = today.total > 0 ? Math.round((today.completed / today.total) * 100) : 0;
  const yesterdayRate =
    yesterday.total > 0 ? Math.round((yesterday.completed / yesterday.total) * 100) : 0;

  return (
    <section className="stats-banner">
      <div>
        <p className="stats-label">きょう</p>
        <p className="stats-value">
          {today.completed}/{today.total}
          <span>({todayRate}%)</span>
        </p>
      </div>
      <div>
        <p className="stats-label">きのう</p>
        <p className="stats-value">
          {yesterday.completed}/{yesterday.total}
          <span>({yesterdayRate}%)</span>
        </p>
      </div>
    </section>
  );
};

export default StatsBanner;
