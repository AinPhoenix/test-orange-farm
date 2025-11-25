// ============================================================================
// Customers List Card Component
// ============================================================================

import React from 'react';
import { MessageSquare, Star, Edit, MoreVertical } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  Select,
  CustomerList,
  CustomerItem,
  CustomerAvatar,
  CustomerInfo,
  CustomerActions,
  Link
} from './styles';

export const CustomersCard = ({ customers, isLoading, isError }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Customers</CardTitle>
        <Select>
          <option>Sort by Newest</option>
        </Select>
      </CardHeader>
      <CustomerList>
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
            <CustomerItem key={i} highlighted={customer.highlighted}>
              <CustomerAvatar color={customer.color} image={customer.avatar} />
              <CustomerInfo>
                <h4>{customer.name}</h4>
                <p>{customer.company}</p>
              </CustomerInfo>
              <CustomerActions>
                <MessageSquare />
                <Star />
                <Edit />
                <MoreVertical />
              </CustomerActions>
            </CustomerItem>
          ))
        )}
      </CustomerList>
      <Link href="#" style={{ marginTop: '16px', display: 'inline-block' }}>
        All customers →
      </Link>
    </Card>
  );
};
