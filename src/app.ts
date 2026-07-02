// interface User{
//     id:number;
//     name:string;
//     email: string
// }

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


import axios from "axios";
interface Products{
    id:number;
    title:string;
    price: string
}

async function getProduct(){
    const res = await axios.get<Products[]>("https://fakestoreapi.com/products")

    console.log(res.data);
    
}
getProduct()