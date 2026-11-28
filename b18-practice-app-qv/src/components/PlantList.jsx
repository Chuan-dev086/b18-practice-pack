/*
  INSTRUCTION (step 2):
  - Import useState and useEffect from "react"
  - Import fetchPlants from "../utils/api"
  - Import Pagination from "./Pagination"
*/

import { useState, useEffect } from "react";
import { fetchPlants } from "../utils/api";
import Pagination from "../components/Pagination";

function PlantList() {
  /*
    INSTRUCTION (step 2a) — the state:

      plants       the array of plants on this page       -> start as []
      search       the text in the search box             -> start as ""  (a string, NOT [])
      type         the selected type                      -> start as ""  (a string, NOT [])
      page         the current page number                -> start as 1
      totalPages   from the API's totalPages              -> start as 0
      loading      true while a request is running        -> start as true
      error        an error message, or null              -> start as null

    Common mistake: if search or type start as [] the first request sends
    "search=&type=" or crashes when you call .map on them. They hold ONE value
    each, so they are strings.

    INSTRUCTION (step 2b) — the fetch:

    Use useEffect to load the plants. It must run again whenever search, type
    or page changes, so its dependency array is [search, type, page].
    Inside it:
      - set loading to true and error to null
      - call fetchPlants({ search, type, page })
      - on success: setPlants(result.data) and setTotalPages(result.totalPages)
        (result is an object; the array is result.data)
      - on failure: set an error message such as "Could not load the plants."
      - in both cases, set loading back to false at the end

    INSTRUCTION (step 2c) — back to page 1:

    When the search text or the type changes, also call setPage(1). Otherwise
    the user can be on page 4 of a search that only has 1 page.
  */

  // the state of current plant data
  const [plants, setPlants] = useState([]);
  //the total pages state
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("");
  const [limit, setLimit] = useState(5);
  const [sunlight, setSunlight] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchPlants({
          search,
          type,
          page,
          sort,
          limit,
          sunlight,
        });
        if (!ignore) {
          setPlants(result.data);
          console.log(result.data);
          setTotalPages(result.totalPages);
        }
      } catch (err) {
        if (!ignore) {
          setError("Could not load the plants.");
          setPlants([]);
          setTotalPages(0);
        }
        {
          err;
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [search, type, page, sort, limit, sunlight]);

  return (
    <div>
      {/*
        INSTRUCTION (step 2d) — the controls, above the list:

        - A search box (Bootstrap class "form-control"). Its value is `search`;
          onChange sets the search and goes back to page 1.
        - A dropdown (Bootstrap class "form-select") for the type with these
          options:
              <option value="">All types</option>   (value is "" so no filter is sent)
              Indoor, Outdoor, Herb, Succulent
          Its value is `type`; onChange sets the type and goes back to page 1.

        INSTRUCTION (step 2e) — the messages:

        - while loading:          "Loading plants…"
        - if there is an error:   the error message (e.g. Bootstrap "alert alert-danger")
        - if plants is empty:     "No plants found."

        INSTRUCTION (step 2f) — the list:

        Use a Bootstrap list group. One <li> per plant, with key={plant.id}:

          <ul className="list-group mb-3">
            <li className="list-group-item d-flex justify-content-between">
              <div>
                <div className="fw-semibold"> name </div>
                <div className="small text-muted"> type · sunlight </div>
              </div>
              <span> RM price (use price.toFixed(2)) </span>
            </li>
          </ul>

        INSTRUCTION (step 3) — below the list:

          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

        Never filter, search or slice the plants in the browser. Send search,
        type and page to the API and show what comes back.
      */}
      {/* Search bar */}
      <div className="mb-3">
        <label className="form-label">Search</label>
        <input
          type="text"
          className="form-control"
          placeholder="Plant name"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>
      {/* Dropdown */}
      <div className="mb-3">
        <label className="form-label">Type</label>
        <select
          className="form-select"
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All types</option>
          <option value="Indoor">Indoor</option>
          <option value="Outdoor">Outdoor</option>
          <option value="Herb">Herb</option>
          <option value="Succulent">Succulent</option>
        </select>
      </div>

      {/* Sunlight dropdown */}
      <div className="mb-3">
        <label className="form-label">Sunlight</label>
        <select
          className="form-select"
          value={sunlight}
          onChange={(e) => {
            setSunlight(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All sunlight</option>
          <option value="Shade">Shade</option>
          <option value="Partial shade">Partial Shade</option>
          <option value="Full sun">Full sun</option>
        </select>
      </div>

      {/* Sorting dropdown */}
      <div className="mb-3">
        <label className="form-label">Sort by</label>
        <select
          className="form-select"
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
        >
          <option value="">None</option>
          <option value="name">A-Z</option>
          <option value="price">Cheapest first</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Items per page</label>
        <select
          className="form-select"
          value={limit}
          onChange={(e) => {
            setLimit(Number(e.target.value)); //👈change the string to number here
            setPage(1); //if change the pages must go to first page
          }}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
        </select>
      </div>

      {/* Data Maping  */}
      {loading && <p>Loading plants...</p>}
      {error && <div className="alert alert-danger">{error}</div>}
      {!loading && !error && plants.length === 0 && <p>No plants found.</p>}
      {!loading && !error && plants.length > 0 && (
        <ul className="list-group mb-3">
          {plants.map((plant) => (
            <li
              key={plant.id}
              className="list-group-item d-flex justify-content-between"
            >
              <div>
                <div className="fw-semibold">{plant.name}</div>
                <div className="small text-muted">
                  {plant.type} . {plant.sunlight}
                </div>
              </div>
              <span>RM {plant.price.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      )}
      {/* Pagination  */}
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}

export default PlantList;
