const cast = require('../dataSets/characters.json');
const pokemon = require('../dataSets/pokedex.json');
console.log(cast)
//import pokemon  from '../dataSets/pokedex.json' assert {type: json};
// function to respond with a json object
// takes request, response, status code and object to send
const respondJSON = (request, response, status, object) => {
  const content = JSON.stringify(object);
  response.writeHead(status, {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(content, 'utf8'),
  });

  // HEAD requests don't get a body with their response.
  // Similarly, 204 status codes are "no content" responses
  // so they also do not get a response body.
  if (request.method !== 'HEAD' && status !== 204) {
    response.write(content);
  }

  response.end();
};

// return user object as JSON
const getCharacters = (request, response) => {
  const responseJSON = {
    cast
  };

  respondJSON(request, response, 200, responseJSON);
};
const addCharacter = (request, response) => {
  // default json message
  const responseJSON = {
    message: 'Name and Pokemon are both required.',
  };

  // grab name and age out of request.body for convenience
  // If either name or age do not exist in the request,
  // they will be set to undefined
  const { name, backstory, pokemon, quote} = request.body;

  // check to make sure we have both fields
  // We might want more validation than just checking if they exist
  // This could easily be abused with invalid types (such as booleans, numbers, etc)
  // If either are missing, send back an error message as a 400 badRequest
  if (!name || !pokemon || !backstory || !quote) {
    responseJSON.id = 'missingParams';
    return respondJSON(request, response, 400, responseJSON);
  }

  // default status code to 204 updated
  let responseCode = 204;

  if (cast[name]){
    responseJSON.id = 'already exists';
     responseJSON.message = `This name already exists. Try a different name!`
   return respondJSON(request, response, 400, responseJSON);
  }

  // If the user doesn't exist yet
  if (!characters[name]) {
    // Set the status code to 201 (created) and create a character
    responseCode = 201;
    characters[name] = {
      name,
    };
     responseJSON.message = `Congrats! you've created your own character!
                             <p> ${characters.name} is now part of the cast!</p>`


  } 

}

export {
  addCharacter,
  getCharacters

}