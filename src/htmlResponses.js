const fs = require('fs'); // pull in the file system module

const index = fs.readFileSync(`${__dirname}/../client/client.html`);
const css = fs.readFileSync(`${__dirname}/../client/style.css`);
const data = fs.readFileSync(`${__dirname}/../dataSets/characters.json`);

const getIndex = (request, response) => {
  response.writeHead(200, { 'Content-Type': 'text/html' });
  response.write(index);
  response.end();
};

const getCSS = (request, response) => {
  response.writeHead(200, { 'Content-Type': 'text/css' });
  response.write(css);
  response.end();
};

const getData = (request, response) => {
  response.writeHead(200, { 'Content-Type': 'text/html' });
  response.write(data);
  response.end();
};

module.exports = {
  getIndex,
  getCSS,
  data,
  getData
};