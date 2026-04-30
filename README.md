## Todo Backend (Express + MongoDB)

### Environment

- **PORT**: defaults to `4000`
- **MONGODB_URI**: required (example: `mongodb://localhost:27017/todos`)
- **CORS_ORIGIN**: defaults to `http://localhost:5173`

### Run locally (without Docker)

```bash
npm install
export MONGODB_URI="mongodb://localhost:27017/todos"
npm run dev
```

### Endpoints

- `GET /health`
- `GET /api/todos`
- `POST /api/todos` body: `{ "text": "..." }`
- `PATCH /api/todos/:id` body: `{ "text"?: "...", "completed"?: true }`
- `DELETE /api/todos/:id`

