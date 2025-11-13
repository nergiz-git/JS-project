let products = [
  {
    image: "https://themewagon.github.io/feane/images/f1.png",
    title: "Delicious Pizza",
    description:
      "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque.",
    price: "$20",
  },
  {
    image: "https://themewagon.github.io/feane/images/f2.png",
    title: "Delicious Burger",
    description:
      "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque.",
    price: "$15",
  },
  {
    image: "https://themewagon.github.io/feane/images/f3.png",
    title: "Delicious Pizza",
    description:
      "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque.",
    price: "$17",
  },
  {
    image: "https://themewagon.github.io/feane/images/f4.png",
    title: "Delicious Pasta",
    description:
      "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque.",
    price: "$18",
  },
  {
    image: "https://themewagon.github.io/feane/images/f5.png",
    title: "French Fries",
    description:
      "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque.",
    price: "$10",
  },
  {
    image: "https://themewagon.github.io/feane/images/f6.png",
    title: "Delicious Pizza",
    description:
      "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque.",
    price: "$15",
  },
  {
    image: "https://themewagon.github.io/feane/images/f7.png",
    title: "Tasty Burger",
    description:
      "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque.",
    price: "$12",
  }
,
  {
    image: "https://themewagon.github.io/feane/images/f8.png",
    title: "Tasty Burger",
    description:
      "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque.",
    price: "$14",
  },
  {
    image: "https://themewagon.github.io/feane/images/f9.png",
    title: "Delicious Pasta",
    description:
      "Veniam debitis quaerat officiis quasi cupiditate quo, quisquam velit, magnam voluptatem repellendus sed eaque.",
    price: "$10",
  }
];

let productsBody = document.getElementById("products");
for (let i = 0; i < products.length; i++) {
  productsBody.innerHTML += `     
            <div class="col-lg-4 p-15"> 
               <div class="box1">
            <div class="top">
            <img src="${products[i].image}" alt="photo" class="image">
            </div>
            <div class="bottom">
            <h5 class="title">${products[i].title}</h5>        
            <p class="description">${products[i].description}</p>
            <div class="price-icon">
            <h6 class="price">${products[i].price}</h6>  
            <div class="border">
            <i class="fa-solid fa-cart-shopping icon2"></i>
            </div>
            </div>
            </div>
           </div>
        </div>`;
}


