var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* GET чёрная матовая. */
router.get('/black', function(req, res, next) {
  res.render('zippo', {
    title: 'Чёрная матовая',
    picture: '/images/black.png',
    desc: 'Зажигалка Zippo с матовым корпусом и логотипом на крышке. Не скользит в руке и не собирает отпечатки.'
  });
});

/* GET латунная. */
router.get('/brass', function(req, res, next) {
  res.render('zippo', {
    title: 'Латунная',
    picture: '/images/brass.png',
    desc: 'Латунный корпус с линиями на углах. Со временем темнеет и покрывается патиной.'
  });
});

/* GET хромированная. */
router.get('/chrome', function(req, res, next) {
  res.render('zippo', {
    title: 'Хромированная',
    picture: '/images/chrome.png',
    desc: 'Зеркальная полировка по стальному корпусу. Отражает свет и собирает отпечатки.'
  });
});

module.exports = router;
