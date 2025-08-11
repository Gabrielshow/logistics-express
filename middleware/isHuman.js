// middlewares/isHuman.js
module.exports = function isHuman(req, res, next) {
  const ua = req.get('User-Agent')?.toLowerCase() || '';

  const knownBots = [
    'bot',
    'crawl',
    'spider',
    'slurp',
    'curl',
    'wget',
    'python',
    'scrapy',
    'httpclient',
    'phantomjs',
    'headless',
    'axios'
  ];

  const isBot = knownBots.some(botKeyword => ua.includes(botKeyword));

  if (isBot) {
    return res.redirect('/');
  }

  next();
};
