let products = [
    { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
    { id: "P02", name: "Chuot khong day Logitech", price: 45, category: "Phu kien", inStock: true },
    { id: "P03", name: "Ban phím Cơ Keychron", price: 95, category: "Phu kien", inStock: false },
    { id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Man hinh", inStock: true },
    { id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phu kien", inStock: true }
];

const case_1 = () => {
    let new_arr = products.filter(product => product.inStock === true).sort((a, b) => b.price - a.price);
    console.log(new_arr);
}

const case_2 = () => {
    let new_arr_2 = products.filter(product => product.category === "Phu kien").map(product => product.name);
    console.log(new_arr_2);
}

const case_3 = () => {
    let new_arr_3 = products.filter(product => product.inStock === true).reduce((total, item) => total + item.price, 0);
    console.log(new_arr_3); 
}

case_1();
case_2();
case_3();