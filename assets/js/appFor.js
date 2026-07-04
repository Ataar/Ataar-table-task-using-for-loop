let products = [

    {
        id: 1,
        name: "Apple iPhone 16",
        category: "Mobile",
        price: 79999,
        rating: 4.8,
        stock: "Available"
    },

    {
        id: 2,
        name: "Samsung Galaxy S25",
        category: "Mobile",
        price: 68999,
        rating: 4.6,
        stock: "Limited"
    },

    {
        id: 3,
        name: "Sony WH-1000XM5",
        category: "Headphones",
        price: 24999,
        rating: 4.9,
        stock: "Available"
    },

    {
        id: 4,
        name: "ASUS Vivobook 15",
        category: "Laptop",
        price: 56999,
        rating: 4.5,
        stock: "Out of Stock"
    },

    {
        id: 5,
        name: "Boat Rockerz 450",
        category: "Headphones",
        price: 1499,
        rating: 4.2,
        stock: "Available"
    },

    {
        id: 6,
        name: "HP Pavilion 15",
        category: "Laptop",
        price: 62999,
        rating: 4.4,
        stock: "Available"
    }

];

let data = document.getElementById('t_Data') //tbody

let table = '';

for(let t = 0; t<products.length; t++)
{
    let t_badge = '';
     if(products[t].stock=='Available')
     {
        t_badge = `<span class="badge bg-success">Available</span>`
     }
     else if(products[t].stock=='Limited')
     {
        t_badge = `<span class="badge bg-warning">Limited</span>`
     }
     else{
        t_badge = `<span class="badge bg-danger">Out of Stock</span>`
     }
   
    table+=`
    
    <tr class="text-center">
    
        <td>${products[t].id}</td>
        <td>${products[t].name}</td>
        <td>${products[t].category}</td>
        <td>${products[t].price}</td>
        <td>${products[t].rating}</td>
        <td>${t_badge}</td>
        
    
    </tr>
    
    ` 
}

data.innerHTML = table


