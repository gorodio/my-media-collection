# My Media Collection

A web app for tracking my personal collection of books, movies, music and video games, in physical and digital formats. Items sit on a bookcase and can be organized by status.

## Stack

- **Frontend:** React with TypeScript, built with Vite and styled with CSS Modules
- **Backend (planned):** Ruby on Rails API
- **Database (planned):** PostgreSQL

See [ARCHITECTURE.md](ARCHITECTURE.md) for how the pieces fit together.

## Planned screens

1. **Bookcase:** the main view. Items appear on shelves, and I can reorder them by dragging.
2. **Item detail:** opens when I select an item and shows its full information.
3. **Add / edit item:** a form to add a new item or change an existing one.
4. **Filter and sort controls:** narrow the bookcase by media type, ownership or status, and sort it.

## Item data fields

| Field | Description |
| --- | --- |
| id | Unique identifier |
| title | Name of the item |
| mediaType | game, movie, book or music |
| status | backlog, in-progress or completed |
| ownership | physical, digital, both or none |
| platform | Games only |
| director | Movies only |
| author | Books only |
| artist | Music only |

The backend will add a shelf position for drag-and-drop ordering, plus created and updated timestamps.

## Planned

- Rails API with validations and RSpec tests
- Frontend tests with Vitest
- GitHub Actions for continuous integration
- Deployment to Heroku
- Possibly more media types, such as TV shows

## Status

In early development. The frontend shows sample items as cards. Shelves are next, followed by adding, editing and removing items.
