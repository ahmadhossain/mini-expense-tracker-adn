import { z } from 'zod'

export const createExpenseSchema = z.object({
  amount: z.number().multipleOf(0.01, {
    message: 'Amount is required. Amount must be decimal',
  }),
  category: z.string('Category is required. Category must be string.'),
  date: z.coerce.date('Date is required.'),
  note: z.string().optional(),
})

export const updateExpenseSchema = z.object({
  amount: z
    .number()
    .multipleOf(0.01, {
      message: 'Amount must be decimal',
    })
    .optional(),
  category: z.string('Category must be string.').optional(),
  date: z.coerce.date('Date is not valid.').optional(),
  note: z.string().optional(),
})
