# Database Notes

This workspace uses MongoDB as the primary database.

## Collections

- `projects`
- `animations`
- `contactmessages`

## Seed files

The JSON files in `database/seeds/` are consumed by `backend/scripts/seed.js`.

Run the seed workflow from the workspace root after creating `backend/.env`:

```powershell
npm run seed
```

