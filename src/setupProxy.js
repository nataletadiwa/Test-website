const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
  app.use(
    '/v1/api',
    createProxyMiddleware({
      target: 'https://api.grants.gov',
      changeOrigin: true,
      secure: true,
    })
  );
};
