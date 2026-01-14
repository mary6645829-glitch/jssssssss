function print_names(from, text) { 
  alert(from + ': ' + text);
}
console.log('Артур', 'Лера', 'Вадим', 'Рома', 'Ангелина'); 






const products = [
    "Сгущёнка",
    "Абрикосы",
    "Молоко",
    "Хлеб",
    "Йогурт",
    "Сыр",
    "Капуста",
    "Гречка",
    "Майонез",
    "Картошка"
];

function getRandomProducts(product, count) {
    const shuffled = product.sort(() => 0.5 - Math.random()); 
    return shuffled.slice(0, count); 
} 
const randomProducts = getRandomProducts(products, 1);
console.log(products);
randomProducts.forEach(product => {
    console.log(`- ${product}`);
});