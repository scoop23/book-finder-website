const express = require('express');
const router = express.Router();
const { getQuotes, getRandomBooks } = require('../util')

router.get("/random-quote", async (req, res) => {
  await getQuotes(res);
});

// Discover books from a randomly selected Open Library subject.
router.get("/random-books", async (req, res) => {
  await getRandomBooks(res);
})

module.exports = router;
