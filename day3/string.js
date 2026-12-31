// LEARNING ABOUT STRING


// STRING INDEXING

let str = "Nandan";

console.log(str[0]);
console.log(str[4]);

//Template literals(like f string in python)

let str2 = `heyNandan`;
console.log(str2);
console.log(typeof(str2));

data={
    item:"book",
    price:500
}

let productDetails = `the name of the product is ${data.item} and price is ${data.price}`
console.log(productDetails)

//Method related to string
console.log(str.length);  //return length of str
console.log(str.toUpperCase); //returns  whole string to upper case but dont change them 
console.log(str.toLocaleLowerCase); //returns the whole string to lower case but change the string
console.log(str.trim());//trim all the  white spaces from starting and ending of the string
console.log(str.slice(0,3))//slice string slice(start,end) end not encluded
console.log(str.concat(str2)); //concatenate both string
console.log(str.replace("a","@")) // replace the a with @


