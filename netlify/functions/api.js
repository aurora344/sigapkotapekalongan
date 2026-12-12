// Netlify Function: menjalankan aplikasi Express dari server.js sebagai fungsi serverless.
const serverless = require('serverless-http');
const app = require('../../server');

module.exports.handler = serverless(app);
