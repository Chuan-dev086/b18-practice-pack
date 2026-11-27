/*
  INSTRUCTION (step 3):
  This component draws the page buttons. It receives three props from
  PlantList:
    - page          the current page number
    - totalPages    how many pages there are (from the API's totalPages)
    - onPageChange  a function to call with the new page number

  1. If totalPages is 0 or 1, return null (no buttons needed).

  2. Make an array of page numbers, e.g. for totalPages = 6 -> [1, 2, 3, 4, 5, 6]:
       const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  3. Return Bootstrap pagination markup:
       <ul className="pagination justify-content-center">
         <li className="page-item"> <button className="page-link">Previous</button> </li>
         ... one <li> per page number, from pages.map(...) ...
         <li className="page-item"> <button className="page-link">Next</button> </li>
       </ul>
     - Give the current page's <li> the extra class "active" so it is highlighted.
     - Clicking a number calls onPageChange(number).
     - Previous calls onPageChange(page - 1) and is disabled on page 1.
     - Next calls onPageChange(page + 1) and is disabled on the last page.
*/

function Pagination() {
  return null;
}

export default Pagination;
