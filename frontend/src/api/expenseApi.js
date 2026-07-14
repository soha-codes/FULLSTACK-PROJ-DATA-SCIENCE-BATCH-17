import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080/api/expenses'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Get all expenses (optionally filtered by category)
export const getAllExpenses = (category) => {
  return api.get('', { params: category ? { category } : {} })
}

// Get a single expense by id
export const getExpenseById = (id) => {
  return api.get(`/${id}`)
}

// Add a new expense
export const addExpense = (expense) => {
  return api.post('', expense)
}

// Update an existing expense
export const updateExpense = (id, expense) => {
  return api.put(`/${id}`, expense)
}

// Delete an expense
export const deleteExpense = (id) => {
  return api.delete(`/${id}`)
}

// Get total of all expenses
export const getTotalExpense = () => {
  return api.get('/total')
}

export default api
