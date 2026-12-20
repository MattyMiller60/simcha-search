# Simcha Search

Simcha Search is a responsive wedding inspiration application for discovering community stories, traditions, ideas, and planning resources.

## Wireframes

### Desktop

```text
+--------------------------------------------------------------+
| Logo / Simcha Search          Home Explore Traditions About |
+--------------------------------------------------------------+
|                     Wedding illustration                     |
|        Find inspiration for your special day                 |
|              [ Search wedding inspiration... ] [Search]      |
+--------------------------------------------------------------+
| All | Traditions | Ideas | Resources | Community             |
+--------------------------------------------------------------+
| Community stories                                             |
| [image]  Category  Story title                               |
|          Summary text                         Votes Comments |
+--------------------------------------------------------------+
```

### Mobile

```text
+------------------------------+
| S  Simcha Search       Home |
+------------------------------+
|      illustration           |
| Find inspiration for         |
| your special day             |
| [ Search... ]                |
| [ Search ]                   |
+------------------------------+
| All Traditions Ideas ->      |
+------------------------------+
| [image] Category             |
|         Story title          |
|         Summary              |
+------------------------------+
```

## Technologies

- React 19
- Redux Toolkit and React Redux
- Vite
- CSS
- Vitest and React Testing Library
- Playwright
- Git and GitHub

## Features

- Initial local wedding discussion feed
- Search across titles, descriptions, categories, and authors
- Predefined category filtering
- Accessible detailed-view modal with Escape and backdrop closing
- Recoverable empty state that clears search and filters
- Responsive navigation and card layouts
- Entry, hover, modal, and reduced-motion transitions
- Loading and failure states for local async data

## Future work

- Connect Reddit or another live wedding content API
- Add sorting and pagination
- Add user accounts and saved discussions
- Add comments and sharing
- Improve search with highlighted matches
- Add PWA support, CI/CD deployment, and Lighthouse monitoring
- Provide a custom production domain

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Tests

```bash
npm test
npm run test:e2e
npm run lint
npm run build
```

End-to-end tests run in desktop and mobile Chrome projects through Playwright.
