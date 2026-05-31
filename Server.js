const math = require("./math")

n1=10;
n2=20;

const add = math.addition(n1,n2);
console.log(n1,"+",n2,"=",add);

const sub = math.substract(n1,n2);
console.log(n1,"-",n2,"=",sub)

const multi = math.multiply(n1,n2);
console.log(n1,"*",n2,"=",sub)

const div = math.division(n1,n2);
console.log(n1,"/",n2,"=",div)

const sqr = math.square(n1);
console.log(n1,"*",n1,"=",sqr)