# PlotList React App

A full-featured listing management application built with React, styled after the **TemplateMo 564 Plot Listing** HTML template.

## Features

- **Home Page** – Hero banner, stats, category tiles, feature cards, recent listings preview
- **Add Form** – Validated form using `useActionState` (React 19) with Name, Email, Mobile, Priority (High/Medium/Low), Date of Birth
- **List Page** – Table view with Edit, Delete, Priority Filter (All/High/Medium/Low), Pagination (5 per page)
- **Context API + localStorage** – Data persists across page refreshes
- **Component-based structure** – Header, Footer, Filter, Pagination all separated

## Tech Stack

| Tool | Version |
|------|---------|
| React | 19 |
| React Router DOM | 7 |
| Vite | 6 |
| CSS Modules | — |

## Project Structure

```
src/
├── components/
│   ├── Header.jsx / Header.module.css
│   ├── Footer.jsx / Footer.module.css
│   ├── Filter.jsx / Filter.module.css
│   └── Pagination.jsx / Pagination.module.css
├── context/
│   └── ListingContext.jsx       ← Context API + localStorage
├── hooks/
│   └── useListingForm.js        ← Custom form state hook
├── pages/
│   ├── Home.jsx / Home.module.css
│   ├── AddForm.jsx / AddForm.module.css
│   └── List.jsx / List.module.css
├── App.jsx                      ← Router + Provider
├── main.jsx
└── index.css
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Key Implementation Details

### useActionState (React 19)
The Add Form uses React 19's `useActionState` hook for form submission handling:
```jsx
const [state, submitAction, isPending] = useActionState(formAction, null);
// ...
<form action={submitAction}>
```

### Context API with localStorage
Records are stored in `ListingContext` and synced to `localStorage` via `useEffect`, so data survives page refreshes.

### Routing
- `/`     → Home Page
- `/add`  → Add New Listing (or Edit when navigated with `state.record`)
- `/list` → All Listings with filter & pagination

### Edit Flow
Edit navigates to `/add` passing the record via router state:
```jsx
navigate("/add", { state: { record } });
```

### Pagination
5 records per page. Numeric buttons generated dynamically based on filtered record count.

### Priority Filter
Filters records client-side. Resets to page 1 whenever filter changes.
