# Mini Expense Tracker

A full-stack expense tracking app with a React frontend, Express API, and PostgreSQL database.

## Docker

Run the entire stack with a single command:

```bash
docker-compose up
```

The app is available at [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable            | Default           | Description       |
| ------------------- | ----------------- | ----------------- |
| `POSTGRES_USER`     | `postgres`        | Database user     |
| `POSTGRES_PASSWORD` | `postgres`        | Database password |
| `POSTGRES_DB`       | `expense_tracker` | Database name     |

### Extra feature

I have added the GET /api/expense/categories endpoint.
So that users can pick category like "Food", "Home", "Transport" instead of typing blindly.
