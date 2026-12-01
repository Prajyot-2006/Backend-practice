const path = require('path');

// Gives the current folder path
console.log(__dirname);

// Joins two paths
const fullPath = path.join(__dirname, 'public');  // will create the path as a string. It does not check whether the folder exists.

console.log(fullPath);
