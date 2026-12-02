import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { motion } from 'motion/react';
import { isActive, lastNDays, type ProgressState } from '../../lib/progress';

/** A ring that fills as today's XP approaches the daily goal. */
export function GoalRing({ value, goal, size = 112 }: { value: number; goal: number; size?: number }) {
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  const frac = Math.min(1, goal ? value / goal : 0);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${value} of ${goal} XP today`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-paper-3)" strokeWidth={8} />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={frac >= 1 ? 'var(--color-paid)' : 'var(--color-ink)'}
        strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray={c}
        initial={false}
        animate={{ strokeDashoffset: c * (1 - frac) }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="48%" textAnchor="middle" dominantBaseline="middle" style={{ font: '600 1.5rem var(--font-outlier)', fill: 'var(--color-ink)' }}>
        {value}
      </text>
      <text x="50%" y="68%" textAnchor="middle" dominantBaseline="middle" style={{ font: '500 0.75rem var(--font-body)', fill: 'var(--color-muted)' }}>
        of {goal} XP
      </text>
    </svg>
  );
}

const DAY = new Intl.DateTimeFormat('en-GB', { weekday: 'short' });
const FULL = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

/** The last seven days: a filled square for each day with any learning. Missed days are simply empty. */
export function WeekStrip({ state }: { state: ProgressState }) {
  const days = lastNDays(state, 7);
  return (
    <ol className="week" aria-label="The last seven days">
      {days.map((d, i) => {
        const on = isActive(d);
        return (
          <li key={d.key} className={on ? 'is-on' : ''}>
            <span className="week-box" aria-hidden="true" />
            <span className="week-day">{i === 6 ? 'Today' : DAY.format(d.date)}</span>
            <span className="visually-hidden">
              {FULL.format(d.date)}: {on ? `${d.xp} XP` : 'no learning'}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** XP per day for the last seven days. */
export function WeekChart({ state, height = 180 }: { state: ProgressState; height?: number }) {
  const data = lastNDays(state, 7).map((d, i) => ({ day: i === 6 ? 'Today' : DAY.format(d.date), xp: d.xp, full: FULL.format(d.date) }));
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 0, bottom: 0, left: -12 }} accessibilityLayer>
          <XAxis dataKey="day" tick={{ fill: 'var(--color-muted)', fontSize: 12 }} stroke="var(--color-rule-2)" tickLine={false} />
          <YAxis tick={{ fill: 'var(--color-muted)', fontSize: 12 }} stroke="var(--color-rule-2)" tickLine={false} allowDecimals={false} width={40} />
          <Tooltip
            cursor={{ fill: 'var(--color-paper-3)' }}
            contentStyle={{ background: 'var(--color-cotton)', border: '1px solid var(--color-rule-2)', borderRadius: 6, color: 'var(--color-print)' }}
            labelFormatter={(_, p) => (p?.[0]?.payload?.full as string) ?? ''}
            formatter={(v) => [`${v} XP`, 'earned']}
          />
          <Bar dataKey="xp" fill="var(--color-ink)" radius={[3, 3, 0, 0]} isAnimationActive={false} maxBarSize={36} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
