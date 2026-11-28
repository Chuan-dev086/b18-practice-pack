/*
  INSTRUCTION (step 1 — start here):

  1. Create a constant API_URL that holds the base URL of the back-end:
       http://localhost:5125

  2. Create and EXPORT an async function fetchPlants that receives an object
     with three values: search, type and page.

       export async function fetchPlants({ search = "", type = "", page = 1 }) { ... }

  3. Inside it, build the query string. Only add search and type when they
     are not empty, so "All types" sends no type at all:

       const params = new URLSearchParams();
       if (search) params.append("search", search);
       ... do the same for type ...
       params.append("page", page);

     URLSearchParams also encodes spaces and other characters for you.

  4. Call fetch(`${API_URL}/plants?${params.toString()}`).
     If response.ok is false, throw an Error so the page can show a message.
     Otherwise return response.json().

  Remember: GET /plants returns an OBJECT, not an array:
     { page, limit, total, totalPages, data: [ ...plants ] }
  The function should return that whole object. The component picks out
  `data` and `totalPages`.

  Check it works before moving on: in PlantList, call fetchPlants({}) and
  console.log the result. You should see total: 30 and totalPages: 6.
*/

// 定义API 地址 （API URL）
const API_URL = "http://localhost:5125";

// 声明 fetchPlants 函数
// export：让 PlantList.jsx 可以 import { fetchPlants } from "../utils/api"。
//async：因为里面要用 await fetch(...)。
//fetchPlants：函数名，和 import 的名字必须一致。
//({ search = "", type = "", page = 1 })：参数解构 + 默认值。
export async function fetchPlants({
  search = "",
  type = "",
  sort = "",
  page = 1,
  limit = 5,
  sunlight = "",
}) {
  //创建 URLSearchParams，URLSearchParams 是浏览器内置的工具，专门用来拼查询字符串。
  const params = new URLSearchParams();
  /* 为什么 search 和 type 要包在 if 里？
因为它们的初始值是 ""。空字符串在 JS 里是 falsy
所以：
搜索框空着 → search = "" → if 不成立 → 不添加 search 参数
选 All types → type = "" → if 不成立 → 不添加 type 参数*/
  if (search) {
    params.append("search", search);
  }
  if (type) {
    params.append("type", type);
  }
  if (sort) {
    params.append("sort", sort);
  }
  if (sunlight) {
    params.append("sunlight", sunlight);
  }
  /*为什么 page 不包在 if 里？
因为 page 永远有值（默认 1）。即使不包 if，page 也不会是空字符串。而且后端默认 page=1，你显式传 page=1 也没问题，练习的自测列表也要求能看到 page=1*/
  params.append("page", page);
  params.append("limit", limit);

  //send  request to API_URL
  /* `${API_URL}/plants?${params.toString()}` → http://localhost:5125/plants?search=palm&page=1
params.toString()：把 URLSearchParams 转成字符串。也可以直接 ${params}，效果一样，但 .toString() 更明确。
await fetch(...)：发请求，等响应回来。fetch 返回一个 Promise，await 让它等到有结果再往下走。
response：是响应对象，不是数据。它包含状态码、headers 等。
注意：await 只能在 async 函数里用。 这就是第 2 步要写 async 的原因。*/
  const response = await fetch(`${API_URL}/plants?${params.toString()}`);
  if (!response.ok) {
    throw new Error("Could not load the plants.");
  }
  return response.json();
}
