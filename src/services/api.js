export const fetchCustomers = async () => {
  const response = await fetch('https://randomuser.me/api/?results=4');
  if (!response.ok) {
    throw new Error('Failed to fetch customers');
  }
  const data = await response.json();
  return data.results;
};