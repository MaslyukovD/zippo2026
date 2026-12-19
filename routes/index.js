var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* GET чёрная матовая. */
router.get('/black', function(req, res, next) {
  res.send("<h1>Страница «Чёрная матовая»</h1>");
});

/* GET латунная. */
router.get('/brass', function(req, res, next) {
  res.send("<h1>Страница «Латунная»</h1>");
});

/* GET хромированная. */
router.get('/chrome', function(req, res, next) {
  res.send("<h1>Страница «Хромированная»</h1>");
});

module.exports = router;
