//Exercice 1

var x=5;
var y=10;
const z=15;
x=8;
y=12;
//z=9;

//Exercice2
function testScope() {
    if(true) {
        var a=1;
        let b=2;
    }
    console.log(a); 
    //console.log(b); // ReferenceError: b is not defined
}
testScope();

//Exercice 3

function sayhello(name) {
return'bonjour ${name}';
}
const sayhelloarrow = (name) => 'bonjour ${name}';
console.log(sayhello('Ali'));

//Exercice 4

const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello();
person.sayHelloArrow();
//person.sayHello() utilise le nom qui existe dans l'objet parent, et le nom existe bien dans "person"
// person.sayHelloArrow(); // fait la même chose, mais le parent change de "person" à "global" 
// car c’est une fonction fléchée, et "name" n’existe pas dans le contexte global

import message, { PI, carre } from "./mathUtils.js";

message(); 
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));

//Exercice 5

const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
fruits.pop();
console.log(fruits);
//Exercice 6

const nums = [1, 2, 3, 4, 5];
console.log(nums.map(n => n * 2));
console.log(nums.filter(n => n % 2 === 0));
console.log(nums.reduce((sum, n) => sum + n, 0));
//Exercice 7 
console.log(nums.find(n => n > 3));
console.log(nums.some(n => n < 0));
console.log(nums.every(n => n > 0));
//Exercice 8
const user = { id: 1, name: "Ali", city: "Rabat" };
const { name, city } = user;
console.log(`${name} habite à ${city}`);
const { name: fullName, ...rest } = user;
console.log(fullName);
console.log(rest);
//Exercice 9 
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});

p.then(result => console.log(result));
//Exercice 10 
async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}

getUsers();
//Exercice 11 
const names = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${name}, il est ${hour}h`);
//Exercice 12 
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2);

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4));
//Exercice 13
const settings = { theme: null };
console.log(settings.theme ?? "light"); 

const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email); 
console.log(user2.address?.city);  

const produits = [
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];

const aujourdHui = new Date();

const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);
const total = valides.reduce((s, p) => s + p.prix, 0);

console.log("Produits valides :", valides);
console.log("Total :", total, "DH");

