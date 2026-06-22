import express from 'express'
import {
  createExpense,
  deleteExpense,
  editExpense,
  getAllExpense,
} from '../controllers/expenseController.js'

const router = express.Router()

router.get('/', getAllExpense)
router.post('/', createExpense)
router.put('/:id', editExpense)
router.delete('/:id', deleteExpense)

export default router
