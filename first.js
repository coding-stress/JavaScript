// // console.log("Hey I'm CodingStress");
// // console.log("Now i'm starting to learn is JS");

// name = "Abhishek singh"; //string variable

// age = 22; // integer variable
// LPA = 50; // integer variable

// x = null;
// y = undefined;

// isFollow = false //boolean variable

// console.log(isFollow)
// console.log(y)
// console.log(null)
// console.log(name);
// console.log(age);
// console.log(LPA);


// // KEYWORDS IN VARIABLES ( let , var , const )

// // let veriable = Variable cannot be re-decleared but can be updated. A block scop variable.

// let fulname = "Coding Stress"; 
// let age_is = 24;
// let lpa = 40;
// let a;

// console.log(a)
// console.log(fulname);
// console.log(age_is);
// console.log(lpa);

// // var variable = Variable can be re-decleared & updated. A global scope variable.

// var full_name = "Coding_Stress"; 
// var age_are = 25;
// var Lpa = 45;

// console.log(full_name);
// console.log(age_are);
// console.log(Lpa);
// // before 2015 we use var but in 2015 we got somthing called ES6 (also known as ECMAScript 2015) new standerd of JavaScript 

// // const variable = Variable cannot be re-declared ro updated. A block scop variable.

// const _age = 26;

// const PI = 3.14;

// console.log(_age)
// console.log(PI)

// // DATA TYPE IN JS

// // primitive data type :- Number, String, Bollean, Undefined, Null, Biglnt, Symbol

// // non-primitive data type :- Objects-|- Array
// //                                    |- Function

// // # Primitive Data Type 

// let Age = 21;                       // Number Data Type
// let price = 150.99;                 // Number Data Type
// let Fullname = "StressMindra";      // String Data Type
// let isfollow = true;                // Boolean Data Type
// let c;                              // undefined Data Type
// let b = null;                       // Null Data Type
// let z = BigInt("123");              // BigInt Data Type
// let q = Symbol("waaat daaa faaaa"); // Symbol Data Type


// // # Non-Primitive Data Type

// // Object :- collection of values

// //              Object 
// //                |
// //          |----------|
// //      Ex - Students             --------
// //               |- name    - string     |   - keys
// //               |- age     - number     |
// //               |- marks   - number     |
// //               |- ispass  - boolean    |
// //                                --------

// const student = {
//     Name : "Abhishek",
//     age_is : 22,
//     cgpa : 8.3,
//     isPass: true
// };

// // this is how we can assign new value in object.
// student.age_is = student.age_is + 1;  
// student.Name = 'Coding Stress';
// student.cgpa = 9;
// student.isPass = false;

// console.log(student.age_is) 
// console.log(student.Name) 
// console.log(student.cgpa)
// console.log(student.isPass)

const product = {
    titel: "ball pen",
    rating: 4,
    offer: 5,
    price: 230,
}

console.log(product)

const profile = {
    // profile_img : 
    username : "sharadhakhapra",
    isfollow : true,
    posts : 195,
    followers : "569K",
    following: 4,
    name : "sharadhakhapra",
    category : "Entrepreneur",
    bio : "Apna Collage | Ex-Microsoft, DRDO To educate someone is the highest privilege"
}

console.log(profile)
console.log(typeof profile["username"])