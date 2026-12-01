// Fundamentals of JS 
// arays and objects 
// functions return
// async js coding
// foreach , map , filter , find , indexOf


// popup mssg in browser
alert("hello");
// JS array can store every data types unlike java/c
var temp = [1,2,3,4 , "hello" , true , [1,2] , {} , function(){}];
var arr = [1,3,5,7];

// foreach loop in JS - runs a function for each element
arr.forEach(function(ele) {
    console.log(ele + " hello");
})
console.log(arr);

// map function returns a new array 
var newarr = arr.map(function(ele) {
    return ele*10;
})
console.log(newarr);

// filter - returns elements that satisfy a condition - uses boolean true/false to add the element in the new array
var newbrr = arr.filter(function(ele) {
    if(ele>3) return true;
    else return false;
})
console.log(newbrr);

// find - returns the first matching element
var get = arr.find(function(ele){
    if(ele==5) return ele;
})
console.log(get);

console.log(arr.indexOf(2)); // return value of index 2

// object 
var obj = {
    name : "prajyot",
    age : 20
}
Object.freeze(obj); // means now the obj cannot be update
obj.age = 21;
console.log(obj.age);


// function ki length bhi nikal sakte ho - its just useless but got to know that now - the reason is function is an object in JS thats why it has a property called length
function abcd() {
    return 12;
}
console.log(abcd.length);

function praj(a,b) {

}
console.log(praj.length);

var ans = abcd();
console.log(ans);