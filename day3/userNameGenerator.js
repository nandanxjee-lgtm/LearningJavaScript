// taking name as input
let name =  prompt("Enter your name:").trim();
//creating username usin @+name+length of name
let username=`@${name}${name.length}`;
console.log(username);