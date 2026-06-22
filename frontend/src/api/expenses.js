import api from './axios';

export async function getExpenses() {
  const { data } = await api.get('/api/expense/');
  return data.data.expenses;
}

export async function createExpense(body) {
  const { data } = await api.post('/api/expense/', body);
  return data.data.expense;
}

export async function updateExpense(id, body) {
  const { data } = await api.put(`/api/expense/${id}`, body);
  return data.data.expense;
}

export async function deleteExpense(id) {
  await api.delete(`/api/expense/${id}`);
}

export async function getSummary(month) {
  const params = month != null ? { month } : {};
  const { data } = await api.get('/api/expense/summary', { params });
  return data;
}

export async function getCategories() {
  const { data } = await api.get('/api/expense/categories');
  return data;
}
