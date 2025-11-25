// ============================================================================
// New Deals Card Component
// ============================================================================

import React from 'react';
import { Card, CardTitle, DealsList, DealItem, PlusIcon } from './styles';

export const NewDealsCard = ({ deals }) => {
  return (
    <Card>
      <CardTitle>New deals</CardTitle>
      <DealsList>
        {deals.map((deal, i) => (
          <DealItem key={i}>
            <PlusIcon>+</PlusIcon>
            {deal}
          </DealItem>
        ))}
      </DealsList>
    </Card>
  );
};
