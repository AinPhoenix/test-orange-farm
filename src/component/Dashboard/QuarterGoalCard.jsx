// ============================================================================
// Quarter Goal Card Component
// ============================================================================

import React from 'react';
import { Card, CardTitle, ProgressRing, Link } from './styles';

export const QuarterGoalCard = () => {
  return (
    <Card>
      <CardTitle>Quarter goal</CardTitle>
      <ProgressRing viewBox="0 0 140 140">
        <circle
          cx="70"
          cy="70"
          r="60"
          fill="none"
          stroke="#e5e5e5"
          strokeWidth="12"
        />
        <circle
          cx="70"
          cy="70"
          r="60"
          fill="none"
          stroke="#ffb347"
          strokeWidth="12"
          strokeDasharray={`${377 * 0.84} 377`}
          strokeLinecap="round"
          transform="rotate(-90 70 70)"
        />
        <text x="70" y="80" textAnchor="middle" fontSize="32" fontWeight="700">84%</text>
      </ProgressRing>
      <Link href="#" style={{ marginTop: '16px', display: 'inline-block' }}>All goals →</Link>
    </Card>
  );
};
