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