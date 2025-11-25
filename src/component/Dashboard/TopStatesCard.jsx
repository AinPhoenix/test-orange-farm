// ============================================================================
// Top States Card Component
// ============================================================================

import React from 'react';
import { Card, CardTitle, StatesList, StateItem } from './styles';

export const TopStatesCard = ({ states }) => {
  return (
    <Card>
      <CardTitle>Top states</CardTitle>
      <StatesList>
        {states.map((state, i) => (
          <StateItem key={i} percentage={state.percentage}>
            <span>{state.name}</span>
            <span>{state.value}</span>
          </StateItem>
        ))}
      </StatesList>
    </Card>
  );
};
