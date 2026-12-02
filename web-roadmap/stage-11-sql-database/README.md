# Stage 11: SQL & PostgreSQL

Relational schema and query practice for a student management and expense tracker backend:
- `schema.sql`: normalized tables (`students`, `courses`, `enrollments`, `expenses`) with primary/foreign keys and `CHECK` constraints
- `queries.sql`: sample inserts, multi-table `JOIN`s, and `GROUP BY` aggregations

Run against a local Postgres database:
```bash
psql -d mydb -f schema.sql
psql -d mydb -f queries.sql
```
