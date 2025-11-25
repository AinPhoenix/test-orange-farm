// ============================================================================
// Metrics Card Component
// ============================================================================

import React from 'react';
import { Card, CardTitle, MetricValue, MetricLabel, Link } from './styles';

export const MetricsCard = ({ title, value, label, linkText, icon: Icon }) => {
  return (
    <Card>
      <CardTitle>{title}</CardTitle>
      <MetricValue>
        {value} {Icon && <Icon color="#22c55e" size={32} />}
      </MetricValue>
      <MetricLabel>{label}</MetricLabel>
      <Link href="#">{linkText} →</Link>
    </Card>
  );
};
