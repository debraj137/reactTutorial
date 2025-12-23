// //logical and
// function getName(name){
//     return name;
// }

// let a = true;
// let b = false;
// console.log(a && getName("debraj"));
// console.log(b && getName("Hello"));

// //logical or
// console.log(a || getName("dev"));
// console.log(b || getName("world"));

// //Template literals
// let firstName = 'Debraj';
// let lastName = 'Deb'
// console.log(firstName + ' '+lastName);
// console.log(`${firstName} ${lastName}`);

// //Ternary Operator
// let showRecipeOne = true;

// function getRecipeOneName(recipeName){
//     return recipeName
// }

// function getRecipeTwoName(recipeName){
//     return recipeName
// }

// if(showRecipeOne){
//     console.log(getRecipeOneName('coke'));
// }
// else{
//     console.log(getRecipeTwoName('pizza'));
// }

// showRecipeOne ? console.log(getRecipeOneName('coke')) : console.log(getRecipeTwoName('pizza'));

//object destructuring
    const id =  1;
    const productName = 'Apple Watch';
    const rating = 5;
const product = {
    id,
    productName,
    rating
}

console.log('product',product);

const product2 = {
    description : "Product 2 description",
    id,
    productName,
    rating
}

const {description} = product2;
console.log(description);

let playerDetails = {
    name: 'Sachin',
    nationality: 'Indian',
    position: 'Opener'
}

let {name} = playerDetails;
console.log(name);

//Array destructuring
let arr = [1,2,,3,4];
let [first, second, third, fourth] = arr;
console.log(first)

//default parameters
function mulOfTwoNum(num1=3, num2=5){
    console.log(num1, num2);
    return num1*num2
}
console.log(mulOfTwoNum());

//spread operator
const array2 = [2,3,4];
const array3 = [5,6,7];
console.log(...array2)
console.log([99,...array2,9,...array3,8])

//rest parameter example 
function getInfo(a,b,...c){
    console.log(a,b,c);
    return 'Hello'
}
console.log(getInfo(1,2,3,4,5,6,7,8,9))

//map, filter, find, some, every, includes, indexOf, findIndex
const personArray = [
    {
        name: 'Sachin',
        age: 30,
        country: 'India'
    },
    {
        name: 'John',
        age: 35,
        country: 'USA'
    },
    {
        name: 'Peter',
        age: 40,
        country: 'USA'
    },
    {
        name: 'Jian',
        age: 50,
        country: 'Japan'
    }
]
//map
let getAllName = personArray.map((singlePerson)=>{
    return singlePerson.name
})
console.log(getAllName);

//find
let getPersonFromUSA = personArray.find((singlePerson)=>{
    return singlePerson.country == 'USA'
})
console.log(getPersonFromUSA);

//filter
let getAllPersonFromUSA = personArray.filter((singlePerson)=>{
    return singlePerson.country == 'USA'
})
console.log(getAllPersonFromUSA)

//some
let someExample = personArray.some((singlePerson)=>{
    return singlePerson.age >40
})
console.log(someExample);

//every
let everyExample = personArray.every((singlePerson)=>{
    return singlePerson.age>40
})
console.log(everyExample);

//includes, indexOf
let fruitsArray = ['apple','banana','mango'];
console.log(fruitsArray.includes('apple'));
console.log(fruitsArray.indexOf('banana'));

//findIndex
let indexOfPersonFromUSA = personArray.findIndex((singlePerson)=>{
    return singlePerson.country == 'USA'
})
console.log(indexOfPersonFromUSA);

//data fetching
let getListOfProductElement = document.querySelector(".list-of-products");

function renderProducts(products){
    getListOfProductElement.innerHTML = products.map((singleProduct)=>{
        // console.log(singleProduct.title)
       return  `<p>${singleProduct.title}</p>`
    }).join(' ')
}

async function getListOfProducts() {
    try {
        const apiResponse = await fetch('https://dummyjson.com/products',{
            method:'GET'
        })
        const result = await apiResponse.json();
        console.log(result);
        if(result?.products?.length > 0) renderProducts(result.products)
    } catch (error) {
        console.log(error);
        
    }
}

getListOfProducts();

