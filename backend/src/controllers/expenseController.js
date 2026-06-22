import { prisma } from '../config/db.js'

export async function getAllExpense(req, res) {
  const expenses = await prisma.expense.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  })

  res.json({
    status: 'success',
    data: {
      expenses: expenses.map((expense) => ({
        ...expense,
        amount: Number(expense.amount),
      })),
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
      expense: {
        ...expense,
        amount: Number(amount),
      },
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
        ...updatedExpense,
        amount: Number(updatedExpense.amount),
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

export async function getSummaryByCategory(req, res) {
  const now = new Date()

  const month = req.query.month ? parseInt(req.query.month) : undefined

  const where = month
    ? {
        date: {
          gte: new Date(now.getFullYear(), month - 1, 1),
          lt: new Date(now.getFullYear(), month, 1),
        },
      }
    : {}

  const [totalSpend, categoryBreakdown] = await Promise.all([
    prisma.expense.aggregate({
      where,
      _sum: {
        amount: true,
      },
    }),
    prisma.expense.groupBy({
      where,
      by: ['category'],
      _sum: {
        amount: true,
      },
      orderBy: {
        _sum: {
          amount: 'desc',
        },
      },
    }),
  ])

  res.json({
    totalSpend: Number(totalSpend._sum.amount ?? 0),
    breakdownByCategory: categoryBreakdown.map((item) => ({
      category: item.category,
      total: Number(item._sum.amount ?? 0),
    })),
  })
}

export async function getAllCategories(req, res) {
  const categories = await prisma.expense.findMany({
    distinct: ['category'],
    select: {
      category: true,
    },
    orderBy: {
      category: 'asc',
    },
  })

  res.json(categories.map(({ category }) => category))
}
