import type { ReactNode } from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  trend: string;
  trendType: 'success' | 'warning' | 'neutral';
  icon: ReactNode;
  valueColor?: string;
}

export function MetricCard({ title, value, trend, trendType, icon, valueColor = '' }: MetricCardProps) {
  return (
    <div className="card metric-card">
      <div className="metric-header">
        <h3>{title}</h3>
        {icon}
      </div>
      <p className={`metric-value ${valueColor}`}>{value}</p>
      <span className={`metric-trend ${trendType}`}>{trend}</span>
    </div>
  );
}
