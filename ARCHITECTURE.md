# Architecture

What My Media Collection should look like when it is finished. Most of this is not built yet; see [Build order](#build-order) for what exists today. Names marked "proposed" can change as the project grows.

## Overview

A React app in the browser talks to a Rails API over REST. The API stores everything in Postgres.

```mermaid
flowchart LR
  user([Browser, desktop or phone])
  subgraph fe [Frontend: React + TypeScript]
    ui[Components]
    state[Collection state]
    api[API module]
  end
  subgraph be [Backend: Rails API]
    ctrl[Controller]
    model[Model + validations]
  end
  db[(Postgres)]

  user --> ui
  ui <--> state
  state <--> api
  api <-->|JSON over REST| ctrl
  ctrl <--> model
  model <--> db
```

Each part only talks to its neighbor. Components never call the API directly, so replacing sample data with the real backend should not change `MediaCard` or `Shelf`.

## Frontend

### Components

```mermaid
flowchart TD
  App --> Controls[FilterSortControls]
  App --> Bookcase
  App --> Form[MediaForm]
  App --> Detail[ItemDetail]
  Bookcase --> Shelf
  Shelf --> MediaCard
```

| Component | Job | Status |
| --- | --- | --- |
| `App` | Holds the collection state and passes it down | Started |
| `MediaCard` | Shows one item | Built |
| `Shelf` | Lays out a list of items as cards | Next |
| `Bookcase` | Groups items into shelves | Proposed |
| `MediaForm` | Adds or edits an item | Proposed |
| `ItemDetail` | Shows everything about one item | Proposed |
| `FilterSortControls` | Narrows and sorts the bookcase | Proposed |

Data flows down through props. Changes flow up through callback props, so only the component that owns the state changes it.

### API module

One small typed module is the only place that knows the backend exists. It:

- offers functions to list, create, update and delete items
- converts between Rails names (`media_type`) and TypeScript names (`mediaType`)
- turns failed requests into errors the UI can show

## Data model

In TypeScript, `MediaItem` is a union of `Game`, `Movie`, `Book` and `Music`, told apart by `mediaType`. In Postgres, the proposal is one `media_items` table:

| Column | Type | Notes |
| --- | --- | --- |
| `id` | bigint | Primary key |
| `title` | string | Required |
| `media_type` | string | `game`, `movie`, `book` or `music` |
| `status` | string | `backlog`, `in-progress` or `completed` |
| `ownership` | string | `physical`, `digital`, `both` or `none` |
| `platform` | string | Games only |
| `director` | string | Movies only |
| `author` | string | Books only |
| `artist` | string | Music only |
| `sort_order` | integer | Position on the shelf, for drag and drop |
| `created_at`, `updated_at` | datetime | Set by Rails |

- **One table, not four:** the bookcase always shows mixed media, so one query can load it all. The cost is that three of the four detail columns are empty on every row.
- **`media_type`, not `type`:** Rails reserves a column called `type` for single-table inheritance.
- **Validated twice:** TypeScript catches mistakes in the code, but it cannot check data arriving at runtime. Rails validations are what protect the database.

## REST API (proposed)

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/media_items` | List all items |
| `GET` | `/api/media_items/:id` | Get one item |
| `POST` | `/api/media_items` | Add an item |
| `PATCH` | `/api/media_items/:id` | Edit an item, including its `sort_order` |
| `DELETE` | `/api/media_items/:id` | Remove an item |

### Example: adding a game

```mermaid
sequenceDiagram
  actor User
  participant Form as MediaForm
  participant App
  participant API as API module
  participant Rails
  participant DB as Postgres

  User->>Form: Fills in the form and saves
  Form->>App: Passes up the new item
  App->>API: Create item
  API->>Rails: POST /api/media_items
  Rails->>Rails: Validate
  alt valid
    Rails->>DB: Insert row
    Rails-->>API: 201 with the saved item
    API-->>App: Typed MediaItem
    App-->>User: Card appears on the shelf
  else invalid
    Rails-->>API: 422 with error messages
    API-->>App: Error
    App-->>User: Form shows what to fix
  end
```

## Repository layout

```
my-media-collection/
  frontend/          React app
    src/
      types.ts       Shared types (built)
      data.ts        Sample data, until the API replaces it (built)
      api.ts         API module (proposed)
      *.tsx          Components, each with its own CSS Module
  backend/           Rails API (planned)
  .github/workflows/ CI (planned)
```

## Testing and deployment

- **Vitest** covers the frontend: components and the API module.
- **RSpec** covers the backend: validations and endpoints.
- **GitHub Actions** runs both suites and the TypeScript build on every pull request.
- **Heroku** hosts the app and its Postgres database.

## Mobile and drag and drop

The web version comes first, with flexible layouts tested at phone width. Drag and drop will use dnd-kit, with touch support planned from the start. Dropping a card updates `sort_order`.

## Build order

1. **Done:** scaffold, types, sample data, `MediaCard`
2. **Now:** `Shelf`, then add, edit and remove using local state
3. Rails API with Postgres and RSpec
4. API module, replacing the sample data
5. Filter, sort and item detail
6. Drag and drop
7. CI and deployment

Stretch goals: Framer Motion, GraphQL, and a PWA or Capacitor wrap.

## Open decisions

- **What is a shelf?** One per status, one per media type, or something the user chooses.
- **More media types:** whether to add TV shows or a general "other" type. The code has neither yet.
- **Sign-in:** none is planned. Once deployed, anyone with the URL could edit the collection, so decide this before going live.
- **Hosting:** Rails can serve the built frontend as one Heroku app, or the two can be deployed separately, which needs CORS set up.
