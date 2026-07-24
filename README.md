# todo-app

## File Structure

```
todo-app/
├── package.json          # root - defines workspaces
├── packages/
│   ├── shared/           # shared types, API client, hooks
│   │   ├── package.json
│   │   └── src/
│   ├── web/              # React + Vite app
│   │   ├── package.json
│   │   └── src/
│   └── mobile/           # Expo app
│       ├── package.json
│       └── src/
└── backend/              # Node + Express + PostgreSQL
    ├── package.json
    └── src/
```
## Running the script

**Terminal one**
``` bash
# start the server
node backend/src/server.js
```

**Terminal two**
``` bash
# launch the web page 
npm run dev:web
```

## Testing with node, CURL, & PostgresSQL

**Terminal one**
``` bash
# start the server
node backend/src/server.js
```

**Terminal two**
```bash
# GET — no body needed
curl http://localhost:3000/tasks

# POST — create a new task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy milk"}'

# PATCH — update that task using its id
curl -X PATCH http://localhost:3000/tasks/7 \
  -H "Content-Type: application/json" \
  -d '{"is_done": true}'

# DELETE — remove the task from the database using its id
curl -X DELETE http://localhost:3000/tasks/7
```