const axios = require('axios');
const genres = require('../../shared/constants/genres.json');
const { getBookFromSearch, searchBooks } = require('./openLibUtil');

function getTitleByAuthor(query, res, page) {
  return getBookFromSearch(null, res, { type: 'author', q: query, page });
}

function getTitleName(query, res, page) {
  return getBookFromSearch(null, res, { type: 'title', q: query, page });
}

function getTitleAndAuthor([title, author], res, page) {
  return getBookFromSearch(null, res, { type: 'title-author', q: title, author, page });
}

async function getQuotes(res) {
  try {
    const response = await axios.get('https://zenquotes.io/api/random', { timeout: 30000 });
    return res.json(response.data);
  } catch {
    return res.status(502).json({ error: 'Unable to load a quote. Please try again later.' });
  }
}

async function sendSubjectBooks(genre, res, random = false) {
  try {
    const params = {
      subject: genre.toLowerCase(),
      limit: 10,
      page: 1,
      fields: 'key,title,author_name,cover_i,cover_edition_key,first_publish_year,subject,language',
      ...(random ? { sort: 'random' } : {}),
    };
    let data = await searchBooks(params);
    // Discovery can use any subject; selected genre requests must stay on that genre.
    if (random && !data.docs?.length && params.subject !== 'fiction') {
      data = await searchBooks({ ...params, subject: 'fiction' });
    }
    return res.json(data);
  } catch (error) {
    const status = error.response?.status === 429 ? 429 : 502;
    return res.status(status).json({ error: 'Open Library is unavailable or busy. Please try again later.' });
  }
}

function getRandomBooks(res) {
  const keywords = Object.keys(genres);
  const genre = keywords[Math.floor(Math.random() * keywords.length)];
  return sendSubjectBooks(genre, res, true);
}

function getGenre(genre, res) {
  return sendSubjectBooks(genre, res);
}

module.exports = { getTitleByAuthor, getTitleName, getTitleAndAuthor, getQuotes, getGenre, getRandomBooks };
