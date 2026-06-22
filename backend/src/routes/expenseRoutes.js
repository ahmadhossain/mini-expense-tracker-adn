import express from 'express'
import {
  createExpense,
  deleteExpense,
  editExpense,
  getAllExpense,
} from '../controllers/expenseController.js'
import { validateRequest } from '../middleware/validateRequest.js'
import {
  createExpenseSchema,
  updateExpenseSchema,
} from '../validators/expenseValidators.js'

const router = express.Router()

router.get('/', getAllExpense)
router.post('/', validateRequest(createExpenseSchema), createExpense)
router.put('/:id', validateRequest(updateExpenseSchema), editExpense)
router.delete('/:id', deleteExpense)

export default router
