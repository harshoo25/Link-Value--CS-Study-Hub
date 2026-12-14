import React, { useMemo } from 'react';
import './ResourceProgressGraph.css';

const DEFAULT_CATEGORIES = [
  { key: 'Core CS', label: 'Core CS' },
  { key: 'AI/ML', label: 'AI/ML' },
  { key: 'Web Dev', label: 'Web Dev' },
  { key: 'Academics', label: 'Academics' }
];

const RING_RADIUS = 28;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function ResourceProgressGraph({ resources = [], selectedCategory = 'All Resources' }) {
  if (selectedCategory !== 'All Resources') return null;

  const { total, mastered, inProgress, toRead, masteredPct, inProgressPct, toReadPct, categoryBars, maxCategoryTotal } =
    useMemo(() => {
      const counts = { mastered: 0, inProgress: 0, toRead: 0 };
      const byCategory = new Map(
        DEFAULT_CATEGORIES.map((cat) => [
          cat.key,
          { key: cat.key, label: cat.label, total: 0, mastered: 0, inProgress: 0, toRead: 0 }
        ])
      );

      for (const item of resources) {
        if (item.status === 'Mastered') counts.mastered += 1;
        else if (item.status === 'In Progress') counts.inProgress += 1;
        else counts.toRead += 1;

        const catKey = item.category || 'Other';
        if (!byCategory.has(catKey)) {
          byCategory.set(catKey, {
            key: catKey,
            label: catKey,
            total: 0,
            mastered: 0,
            inProgress: 0,
            toRead: 0
          });
        }
        const entry = byCategory.get(catKey);
        entry.total += 1;
        if (item.status === 'Mastered') entry.mastered += 1;
        else if (item.status === 'In Progress') entry.inProgress += 1;
        else entry.toRead += 1;
      }

      const sum = resources.length;
      const pct = (value) => (sum > 0 ? Math.round((value / sum) * 100) : 0);

      const bars = Array.from(byCategory.values()).filter((entry) =>
        selectedCategory === 'All Resources' ? true : entry.key === selectedCategory || entry.total > 0
      );
      const maxTotal = Math.max(1, ...bars.map((entry) => entry.total));

      return {
        total: sum,
        mastered: counts.mastered,
        inProgress: counts.inProgress,
        toRead: counts.toRead,
        masteredPct: pct(counts.mastered),
        inProgressPct: pct(counts.inProgress),
        toReadPct: pct(counts.toRead),
        categoryBars: bars,
        maxCategoryTotal: maxTotal
      };
    }, [resources, selectedCategory]);

  const masteredRatio = total > 0 ? mastered / total : 0;
  const inProgressRatio = total > 0 ? inProgress / total : 0;
  const masteredLength = masteredRatio * RING_CIRCUMFERENCE;
  const inProgressLength = inProgressRatio * RING_CIRCUMFERENCE;

  return (
    <section className="progress-graph-card" aria-label="Resource progress graph">
      <div className="progress-summary-panel">
        <div className="progress-summary-header">
          <div className="progress-ring-wrap" aria-hidden="true">
            <svg className="progress-ring" viewBox="0 0 72 72">
              <circle className="progress-ring-track" cx="36" cy="36" r={RING_RADIUS} />
              {inProgressLength > 0 && (
                <circle
                  className="progress-ring-inprogress"
                  cx="36"
                  cy="36"
                  r={RING_RADIUS}
                  strokeDasharray={`${inProgressLength} ${RING_CIRCUMFERENCE}`}
                  strokeDashoffset={-masteredLength}
                />
              )}
              {masteredLength > 0 && (
                <circle
                  className="progress-ring-mastered"
                  cx="36"
                  cy="36"
                  r={RING_RADIUS}
                  strokeDasharray={`${masteredLength} ${RING_CIRCUMFERENCE}`}
                />
              )}
            </svg>
            <span className="progress-ring-value">{masteredPct}%</span>
          </div>

          <div className="progress-heading">
            <h2>Learning Progress</h2>
            <p>
              {mastered} of {total} {total === 1 ? 'resource' : 'resources'} mastered
            </p>
          </div>
        </div>

        <div
          className="progress-stacked-bar"
          role="img"
          aria-label={`Progress breakdown: ${mastered} mastered (${masteredPct}%), ${inProgress} in progress (${inProgressPct}%), ${toRead} to read (${toReadPct}%)`}
        >
          <span
            className="progress-segment seg-mastered"
            style={{ width: `${total > 0 ? (mastered / total) * 100 : 0}%` }}
          />
          <span
            className="progress-segment seg-inprogress"
            style={{ width: `${total > 0 ? (inProgress / total) * 100 : 0}%` }}
          />
          <span
            className="progress-segment seg-toread"
            style={{ width: `${total > 0 ? (toRead / total) * 100 : 0}%` }}
          />
        </div>

        <div className="progress-legend">
          <span className="progress-legend-item">
            <span className="legend-dot dot-mastered" aria-hidden="true" />
            <span>Mastered</span>
            <strong>{mastered}</strong>
          </span>
          <span className="progress-legend-item">
            <span className="legend-dot dot-inprogress" aria-hidden="true" />
            <span>In Progress</span>
            <strong>{inProgress}</strong>
          </span>
          <span className="progress-legend-item">
            <span className="legend-dot dot-toread" aria-hidden="true" />
            <span>To Read</span>
            <strong>{toRead}</strong>
          </span>
        </div>
      </div>

      <div className="progress-chart-panel">
        <div className="progress-chart-header">
          <h3>Category Breakdown</h3>
          <span className="progress-chart-caption">Stacked by status</span>
        </div>

        <div className="progress-bar-chart" role="list" aria-label="Resources by category">
          {categoryBars.map((bar) => {
            const barHeightPct = (bar.total / maxCategoryTotal) * 100;
            const masteredPart = bar.total > 0 ? (bar.mastered / bar.total) * 100 : 0;
            const progressPart = bar.total > 0 ? (bar.inProgress / bar.total) * 100 : 0;
            const toReadPart = bar.total > 0 ? (bar.toRead / bar.total) * 100 : 0;

            return (
              <div
                className="chart-bar-col"
                key={bar.key}
                role="listitem"
                title={`${bar.key}: ${bar.total} total (${bar.mastered} Mastered, ${bar.inProgress} In Progress, ${bar.toRead} To Read)`}
              >
                <span className="chart-bar-total">{bar.total}</span>
                <div className="chart-bar-track">
                  <div className="chart-bar-fill" style={{ height: `${barHeightPct}%` }}>
                    {toReadPart > 0 && (
                      <span className="chart-seg seg-toread" style={{ height: `${toReadPart}%` }} />
                    )}
                    {progressPart > 0 && (
                      <span className="chart-seg seg-inprogress" style={{ height: `${progressPart}%` }} />
                    )}
                    {masteredPart > 0 && (
                      <span className="chart-seg seg-mastered" style={{ height: `${masteredPart}%` }} />
                    )}
                  </div>
                </div>
                <span className="chart-bar-label">{bar.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
