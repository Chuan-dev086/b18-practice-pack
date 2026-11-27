# Laman Hijau — Practice App (your folder)

Practice for the CU2 retake. You build a small plant-shop page with a
**search box**, **one filter** and **pagination**, all done by the back-end.

## Getting started

1. Start the back-end in its own terminal:

   ```
   cd b18-practice-api
   npm install
   npm start          # http://localhost:5125
   ```

2. Then, in this folder:

   ```
   npm install
   npm run dev        # http://localhost:5173
   ```

## Work through the files in this order

| Step | File | What you build |
|:---:|------|----------------|
| 1 | `src/utils/api.js` | the `fetchPlants` function that calls `GET /plants` |
| 2 | `src/components/PlantList.jsx` | state, `useEffect`, the search box, the filter, the messages and the list |
| 3 | `src/components/Pagination.jsx` | the page buttons |
| 4 | `src/App.jsx` | the header, and showing `PlantList` |

Every file has `INSTRUCTION:` comments that explain each step. Bootstrap is
already loaded in `main.jsx`, so you can use classes such as `form-control`,
`form-select`, `list-group` and `pagination` straight away.

When you finish, go through the **self-check list** in the practice sheet.

## Rules (the same as in the exam)

- Search, filtering and pagination are done by the **back-end**. Send the
  query parameters and show what comes back. Never `.filter()`, `.slice()` or
  sort the plants in the browser.
- Do not change anything in `b18-practice-api`.
- Open the browser's **Network** tab while you test: every change should send a
  new request to `localhost:5125/plants?...`.
