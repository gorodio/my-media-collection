# My Media Collection

A web app for tracking my personal collection of books, movies, TV shows, music and video games, in physical and digital formats. Items sit on a bookcase and can be organized by status.

## Stack

- **Frontend:** React with TypeScript, built with Vite and styled with Tailwind CSS
- **Backend:** Ruby on Rails API
- **Database:** PostgreSQL

## Screens

1. **Bookcase:** the main view. Items appear on shelves, and I can reorder them by dragging.
2. **Item detail:** opens when I select an item and shows its full information.
3. **Add / edit item:** a form to add a new item or change an existing one.
4. **Filter and sort controls:** narrow the bookcase by type, format or status, and sort it.

## Item data fields

| Field | Description |
| --- | --- |
| id | Unique identifier |
| title | Name of the item |
| type | book, movie, tv, music, game or other |
| format | physical or digital |
| status | to_complete, in_progress or completed |
| sort_order | Position on the shelf, used for drag-and-drop ordering |
| created_at | When the item was added |
| updated_at | When the item was last changed |

## Planned

- Rails API with validations and RSpec tests
- Frontend tests with Vitest
- GitHub Actions for continuous integration
- Deployment to Heroku

## Status

In early development.
