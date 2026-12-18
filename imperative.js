fetch('https://swapi.dev/api/people/1').then(results => results.json()).
then(json => console.log(json));