import { prisma } from '../config/db.js'

export async function getAllExpense(req, res) {
  const expenses = await prisma.expense.findMany()

  res.json({
    status: 'success',
    data: {
      expenses,
    },
  })
}

export async function createExpense(req, res) {
  const { amount, category, note, date } = req.body

  const expense = await prisma.expense.create({
    data: {
      amount,
      category,
      note,
      date,
    },
  })

  res.status(201).json({
    status: 'success',
    data: {
      expense,
    },
  })
}

export async function editExpense(req, res) {
  const { amount, category, note, date } = req.body

  const expenseExists = await prisma.expense.findUnique({
    where: {
      id: req.params.id,
    },
  })

  if (!expenseExists) {
    return res.status(404).json({
      error: 'Expense not found!',
    })
  }

  const updatedExpense = await prisma.expense.update({
    where: {
      id: req.params.id,
    },
    data: {
      amount,
      category,
      note,
      date,
    },
  })

  res.json({
    status: 'success',
    data: {
      expense: {
        id: updatedExpense.id,
        amount: updatedExpense.amount,
        category: updatedExpense.category,
        note: updatedExpense.note,
        date: updatedExpense.date,
      },
    },
  })
}

export async function deleteExpense(req, res) {
  const expenseExists = await prisma.expense.findUnique({
    where: {
      id: req.params.id,
    },
  })

  if (!expenseExists) {
    return res.status(404).json({
      error: 'Expense not found!',
    })
  }

  const expense = await prisma.expense.delete({
    where: {
      id: req.params.id,
    },
  })

  res.status(204).json(expense)
}
