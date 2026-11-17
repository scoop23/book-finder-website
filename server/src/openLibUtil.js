const axios = require("axios")
require('dotenv').config();

const openLibUrl = process.env.OPEN_LIBRARY_URL || "https://openlibrary.org";
const myEmail = process.env.MY_EMAIL;

const axiosBase = axios.create({
  baseURL: openLibUrl,
  headers: {
    "User-Agent": `BookFinderWeb/1.0 (${myEmail})`,
    "Accept": "application/json"
  },
  timeout: 30000, // bumped it up to 30 seconds
})

const myCache = new Map();

async function searchBooks(params) {
  const cacheKey = JSON.stringify(params);
  if (myCache.has(cacheKey)) return myCache.get(cacheKey);
  // Share in-flight requests as well as successful results.
  const request = axiosBase.get('/search.json', { params }).then(response => response.data);
  myCache.set(cacheKey, request);
  try {
    const data = await request;
    setTimeout(() => myCache.delete(cacheKey), 5 * 60 * 1000).unref();
    return data;
  } catch (error) {
    myCache.delete(cacheKey);
    throw error;
  }
}

async function getBookFromSearch(req, res, search) {
  const limit = 30;
  try {
    const params = { page: Math.max(1, parseInt(search.page, 10) || 1), limit };

    switch (search.type) {
      case "title":
        params.title = search.q;
        break;
      case "author": // if author then { author : query, page }
        params.author = search.q;
        break;
      case "title-author":
        params.title = search.q;
        params.author = search.author;
        break;
      default:
        return res.status(400).json({ error: "Invalid search type" });
    };

    return res.send(await searchBooks(params));
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function getWork(req, res) {
  const { id } = req.params;
  try {
    const response = await axiosBase.get(`/works/${id}.json`);
    res.send(response.data);
  } catch (err) {
    const status = err.response?.status || 500;
    return res.status(status).json({
      error: status === 503
        ? 'OpenLib is busy, please try again'
        : 'Something Went Wrong'
    })

  }
}

async function getAuthors(req, res) {
  const { authorId } = req.params;
  try {
    const response = await axiosBase.get(`/authors/${authorId}.json`);
    res.send(response.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


module.exports = { getBookFromSearch, getWork, getAuthors, searchBooks };
