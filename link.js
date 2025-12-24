// link.js - handle links from link.txt
const fs = require('fs');
const links = fs.readFileSync('link.txt', 'utf8').split('\n');
module.exports = links;
