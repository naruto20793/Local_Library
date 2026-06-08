var express = require('express');
var router = express.Router();

// GET home page.
router.get("/", (req, res) => {
  // Redireciona para o tema Lord of Mysteries
  res.redirect("/lord/characters");
});

module.exports = router;
