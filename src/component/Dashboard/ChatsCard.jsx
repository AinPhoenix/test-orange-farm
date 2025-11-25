// ============================================================================
// Chats Card Component
// ============================================================================

import React from 'react';
import {
  Card,
  CardTitle,
  MetricLabel,
  CustomerChat,
  AvatarWrapper,
  SmallAvatar
} from './styles';

export const ChatsCard = ({ customers, isLoading, isError }) => {
  return (
    <Card>
      <CardTitle>Chats</CardTitle>
      <MetricLabel>2 unread messages</MetricLabel>
      <CustomerChat>
        {isLoading ? (
          <div style={{ padding: '20px', textAlign: 'center', color: '#888' }}>
            Loading customers...
          </div>
        ) : isError ? (
          <div style={{ padding: '20px', textAlign: 'center', color: '#ff0000' }}>
            Error loading customers
          </div>
        ) : (
          customers.map((customer, i) => (
            <AvatarWrapper key={i}>
              <SmallAvatar
                color={customer.color}
                image={customer.avatar}
                hasUnread={i < 2}
              />
            </AvatarWrapper>
          ))
        )}
      </CustomerChat>
    </Card>
  );
};
