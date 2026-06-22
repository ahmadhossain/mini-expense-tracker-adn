import { useCallback, useState } from 'react';
import {
  createExpense,
  deleteExpense,
  getCategories,
  getExpenses,
  getSummary,
  updateExpense,
} from '../api/expenses';

export function useExpenses() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCategories = useCallback(async () => {
    try {
      const data = await getCategories();
      setCategories(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getExpenses();
      setExpenses(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSummary = useCallback(async (month = null) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getSummary(month);
      setSummary(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const addExpense = useCallback(async (body) => {
    setError(null);
    try {
      await createExpense(body);
      await fetchExpenses();
      await fetchCategories();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [fetchExpenses, fetchCategories]);

  const editExpense = useCallback(async (id, body) => {
    setError(null);
    try {
      await updateExpense(id, body);
      await fetchExpenses();
      await fetchCategories();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [fetchExpenses, fetchCategories]);

  const removeExpense = useCallback(async (id) => {
    setError(null);
    try {
      await deleteExpense(id);
      await fetchExpenses();
      await fetchCategories();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [fetchExpenses, fetchCategories]);

  return {
    expenses,
    categories,
    summary,
    loading,
    error,
    setError,
    fetchExpenses,
    fetchCategories,
    fetchSummary,
    addExpense,
    editExpense,
    removeExpense,
  };
}
