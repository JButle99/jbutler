const data = [
  {
    id: 1,
    name: "Invicta Men's Pro Diver",
    img: "https://m.media-amazon.com/images/I/71e04Q53xlL._AC_UY879_.jpg",
    price: 74,
    cat: "Dress",
  },
  {
    id: 11,
    name: "Invicta Men's Pro Diver 2",
    img: "https://m.media-amazon.com/images/I/71e04Q53xlL._AC_UY879_.jpg",
    price: 74,
    cat: "Dress",
  },
  {
    id: 2,
    name: "Timex Men's Expedition Scout ",
    img: "https://m.media-amazon.com/images/I/91WvnZ1g40L._AC_UY879_.jpg",
    price: 40,
    cat: "Sport",
  },
  {
    id: 3,
    name: "Breitling Superocean Heritage",
    img: "https://m.media-amazon.com/images/I/61hGDiWBU8L._AC_UY879_.jpg",
    price: 200,
    cat: "Luxury",
  },
  {
    id: 4,
    name: "Casio Classic Resin Strap ",
    img: "https://m.media-amazon.com/images/I/51Nk5SEBARL._AC_UY879_.jpg",
    price: 16,
    cat: "Sport",
  },
  {
    id: 5,
    name: "Garmin Venu Smartwatch ",
    img: "https://m.media-amazon.com/images/I/51kyjYuOZhL._AC_SL1000_.jpg",
    price: 74,
    cat: "Casual",
  },
  {
    id: 6,
    name: "Townsman Automatic Dark Brown Leather Watch",
    img: "https://fossil.scene7.com/is/image/FossilPartners/ME3098_main?$sfcc_fos_large$",
    price: 280,
    cat: "Luxury",
  },
];

const productsContainer = document.querySelector(".products");

// select input type= text = search box
const searchInput = document.querySelector(".search");
// filter via price range / SLIDER
const priceRange = document.querySelector(".priceRange");

const priceValue = document.querySelector(".priceValue");



//select <div class="cats> 
const categoriesContainer = document.querySelector(".cats");


//Render products into .products
//purpose turn array into html card and inject into <div class="products"></div>
//replace inner content of tag with productcard

const displayProducts = (filteredProducts) => (
    productsContainer.innerHTML = filteredProducts.map((product) =>
`<div class = "product">
<img src = "${product.img}" alt= "${product.name}">
<span class="name">${product.name}</span>
<span class="priceText">$${product.price}</span>

</div>`
).join(""));

displayProducts(data);


//filter as user types in .search
//Source: <input class+"search"> trigger ever keyup
searchInput.addEventListener("keyup", (e)=>
{
    const value =e.target.value.toLowerCase();
    if(value) {
        displayProducts(data.filter((item) => item.name.toLowerCase().indexOf(value) !== -1));



    }else{
        displayProducts(data);
    }
});

// purpose: list catagories from data or array also add alt options
const setCategories = () => {
    const allCats = data.map((item) => item.cat);
    //build unique set with all cat in front for reset
   const categories = [
    "All",
    ...allCats.filter((item, i) => allCats.indexOf(item) === i)
   ];
//render catagories span into container
//effect pop cats with clickable spans

categoriesContainer.innerHTML = categories.map((cat) =>
`<span class="cat">${cat}</span>
`).join("");
//delagated click handler 
categoriesContainer.addEventListener("click", (e) => {
    //create cod to ignore click not on span.cat
    if(!e.target.classList.contains("cat")) return;
    const selectedCat = e.target.textContent;
    if(selectedCat === "All") {
        displayProducts(data);
    } else {
        displayProducts(data.filter((item) => item.cat === selectedCat));
    }
})
}

//price slider limit max price in .priceRange
//purpose inisalize slider min/max from data
const setPrices = () => {
    const priceList = data.map((item) => item.price);
    const minPrice = Math.min(...priceList);
    const maxPrice = Math.max(...priceList);
    // config slider element
    priceRange.min = minPrice;
    priceRange.max = maxPrice;
    priceRange.value = maxPrice;
    //show default max value
    priceValue.textContent = "$" + maxPrice;
    //when slider moves want effect updating label
    priceRange.addEventListener("input", (e) => {
        const current = Number(e.target.value);
        priceValue.textContent = "$" + current;
        //filter products by price
        displayProducts(data.filter((item) => item.price <= current));
    });
};
 
setPrices();
setCategories();

