// const product = {
//   name: "Laptop",
//   price: 50000
// };

// const updated = {
//     ...product ,
//     price2: 45000
// };
// updated.price = 45000;
// console.log(product === updated)
// console.log(updated ); 

// // console.log(product.price); // 45000

// // console.log(product ); 


// const a = {
//   name: "A",
//   address: { city: "Delhi" }
// };

// const b = { ...a , address: { ...a.address } };

// console.log(b)
// b.name = "B";

// b.address.city = "Jaipur";

// console.log(b.name, b.address.city);


const a = {
  address: { city: "Delhi" }
};

const b = { ...a };

b.address = { city: "Mumbai" };

console.log(a.address.city);
console.log(b.address.city);