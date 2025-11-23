let productsJSON = `[
    {"id": 1, "name": "Laptop", "price": 999, "category": "Electronics"}, 
    {"id": 2, "name": "Book", "price": 15, "category": "Education"}, 
    {"id": 3, "name": "Headphones", "price": 79, "category": "Electronics"}
]` ;

let obj = JSON.parse(productsJSON);

function filterByCategory(products, category) {
  return products.filter(product => product.category === category);
}

let electronics = filterByCategory(obj, "Electronics");
let education = filterByCategory(obj, "Education");
console.log(electronics);
console.log(education);

function addNewProduct (id, name, price, category) {
   obj.push({ id, name, price, category });
}

addNewProduct(4, 'Pencil', 2.2, 'Education');

function calculateTotal(products) {
  return products.reduce((accumulator, product) => {
    return accumulator + product.price;
  }, 0);
}
const totalValue = calculateTotal(obj);
console.log(totalValue);

const newProductJSON = JSON.stringify(obj);
console.log(newProductJSON)


