// Aqui vemos los libros disponibles en la página, sus nombres, imágenes y precios, tenemos el carrito de compras, vemos precio total, podemos buscar libros,vaciar el carrito y volver al inicio.
let books = [
    {
        name: "Selected Mathematics Topics 2",
        price: 260,
        image: "https://www.libcientifica.com/imagenes/9789709/978970966310.GIF"
    },
    {
        name: "Energy in Everyday Life Processes",
        price: 260,
        image: "https://www.libcientifica.com/imagenes/9786076/978607632753.GIF"
    },
    {
        name: "Boarding Pass 5",
        price: 220,
        image: "https://imgv2-2-f.scribdassets.com/img/document/978730508/original/c6c71895eb/1?v=1"
    },
    {
        name: "Administration Applications",
        price: 260,
        image: "https://tse2.mm.bing.net/th/id/OIP.x7ZoCUl9rZ-IJBONu3z6FQHaJQ?r=0&pid=Api&h=220&P=0"
    },
    {
        name: "Historical Awareness 2",
        price: 260,
        image: "https://imgv2-2-f.scribdassets.com/img/document/940298544/original/24155cd5d4/1?v=1"
    }
];

let cart = [];

function displayBooks(list) {

    let content = "";

    for (let i = 0; i < list.length; i++) {

        content += `
            <div class="libro">

                <img src="${list[i].image}" alt="${list[i].name}">

                <h3>${list[i].name}</h3>

                <p>$${list[i].price}.00</p>

                <button onclick="addToCart(${books.indexOf(list[i])})">
                    Add to Cart
                </button>

            </div>
        `;
    }

    document.getElementById("libros").innerHTML = content;
}

function addToCart(number) {

    cart.push(books[number]);

    displayCart();

}

function displayCart() {

    let content = "";
    let total = 0;

    for (let i = 0; i < cart.length; i++) {

        content += "<p>" + cart[i].name +
        " - $" + cart[i].price + "</p>";

        total += cart[i].price;
    }

    if (cart.length == 0) {
        content = "Your shopping cart is empty.";
    }

    document.getElementById("carrito").innerHTML = content;

    document.getElementById("total").innerHTML =
    "Total: $" + total + ".00";

}

function searchBooks() {

    let text = document.getElementById("buscador").value.toLowerCase();

    let result = books.filter(function(book) {
        return book.name.toLowerCase().includes(text);
    });

    displayBooks(result);

}

function emptyCart() {

    cart = [];

    displayCart();

}

function goBack() {

    window.location.href = "inicio.html";

}

displayBooks(books);
displayCart();
