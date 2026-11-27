# Laman Hijau — Plant Nursery API (practice)

Back-end for the **CU2 retake practice** (J620-002-4:2020-C02, B18).

> **DO NOT MODIFY the contents of this folder.** Your work is done entirely in
> the `b18-practice-app-qv` folder.

## Running the server

```
npm install
npm start
```

The server starts on **http://localhost:5125**. It has CORS enabled, so your
React app on `http://localhost:5173` can call it directly.

---

## `GET /plants`

Returns the plants sold by Laman Hijau, 5 per page. Supports search, one
filter and pagination.

**Query parameters** — all optional

| Parameter | Values | Notes |
|-----------|--------|-------|
| `search` | any text | matches the plant `name`, case-insensitive, partial match |
| `type`   | `Indoor`, `Outdoor`, `Herb`, `Succulent` | case-insensitive |
| `page`   | integer | default `1` |
| `limit`  | integer | default `5` |

`search` and `type` can be used on their own or **together**. There are
**30** plants in total, so 6 pages of 5.

**Example**

```
GET http://localhost:5125/plants?search=palm&type=Indoor&page=1
```

**Response** — an **object**, not an array:

```json
{
  "page": 1,
  "limit": 5,
  "total": 2,
  "totalPages": 1,
  "data": [
    { "id": 7, "name": "Areca Palm", "type": "Indoor", "sunlight": "Partial shade", "price": 55 },
    { "id": 9, "name": "Parlour Palm", "type": "Indoor", "sunlight": "Shade", "price": 35 }
  ]
}
```

- The plants are inside `data`.
- `total` is how many plants match your search and filter.
- `totalPages` is how many page buttons to show.
- If nothing matches, `data` is an empty array and `total` is `0` (not an
  error).

`price` is in Malaysian ringgit (RM).

## More examples

```
GET /plants                       page 1 (5 plants)
GET /plants?page=2                page 2
GET /plants?search=palm           plants with "palm" in the name
GET /plants?type=Herb             herbs only
GET /plants?search=palm&type=Indoor   both together
GET /plants?search=mint&type=Succulent  nothing matches (empty data)
```
