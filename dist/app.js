"use strict";
// interface User{
//     id:number;
//     name:string;
//     email: string
// }
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// async function getUser(): Promise<User[]>{
//     const res = await fetch("https://jsonplaceholder.typicode.com/users");
//     const users: User[] = await res.json();
//     console.log(users);
//     users.forEach((user)=>{
//         console.log(user.name);
//     })
// }
// getUser()
// async function getUser() {
//   try {
//     const res = await fetch("https://jsonplaceholder.typicode.com/users");
//     const users =  await res.json();
//     console.log(users);
//   } catch (error) {
//     console.log("Something went wrong");
//   }
// }
const axios_1 = __importDefault(require("axios"));
async function getProduct() {
    const res = await axios_1.default.get("https://fakestoreapi.com/products");
    console.log(res.data);
}
getProduct();
