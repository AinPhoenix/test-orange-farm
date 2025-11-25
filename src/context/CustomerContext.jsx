import React, { createContext, useContext } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchCustomers } from '../services/api';

const CustomerContext = createContext();

export const CustomerProvider = ({ children }) => {
  const { data: customers, isLoading, isError, error } = useQuery({
    queryKey: ['customers'],
    queryFn: fetchCustomers,
  });

  return (
    <CustomerContext.Provider value={{ customers, isLoading, isError, error }}>
      {children}
    </CustomerContext.Provider>
  );
};

export const useCustomers = () => {
  const context = useContext(CustomerContext);
  if (!context) {
    throw new Error('useCustomers must be used within CustomerProvider');
  }
  return context;
};
