const close = document.querySelector(".close-btn");
const displaycart = document.querySelector(".display-cart");
const shopbtn = document.querySelector(".shop-btn");

close.addEventListener("click", function () {
  displaycart.classList.add("closestyle");
  displaycart.style.display = "none";
});

shopbtn.addEventListener("click", function () {
  displaycart.style.display = "block";
});

let listproduct = [];
storedata();

function storedata() {
  fetch("products.json")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      listproduct = data;
      adddatatohtml();
    })
    .catch(function (error) {
      console.error("Error loading products:", error);
    });
}

function adddatatohtml() {
  const displaycart = document.querySelector(".whole-item");
  displaycart.innerHTML = "";

  listproduct.forEach(product => {
    displaycart.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>Price: $${product.price}</p>
        <button class="addshop">Add to Cart</button>
      </div>
    `;
  });

  addtocart();
}

function addtocart() {
  const addshopButtons = document.querySelectorAll(".addshop");
  const displayshoplist = document.querySelector(".displayshoplist");

  addshopButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
      let product = listproduct[index];

      // find if this product already exists in cart
      let existitem = Array.from(displayshoplist.querySelectorAll(".eachcart"))
        .find(function (ci) {
          return ci.querySelector(".productname").textContent === product.name;
        });

      if (existitem) {
        // already exists -> just increase quantity
        let quantityText = existitem.querySelector(".quantity");
        let quantity = parseInt(quantityText.textContent);
        quantity++;
        quantityText.textContent = quantity;

        updateprice(existitem);
        updatespan();
      } else {
        // create new cart item
        let cartItem = document.createElement("div");
        cartItem.classList.add("eachcart");
        cartItem.innerHTML = `
          <div class="detailitem">
            <img src="${product.image}" alt="${product.name}">
            <p class="productname">${product.name}</p>
            <p class="price" data-price="${product.price}">$${product.price}</p>
          </div>
          <div class="quantitybtn">
            <button class="decreasebtn">-</button>
            <span class="quantity">1</span>
            <button class="increasebtn">+</button>
          </div>
        `;

        displayshoplist.appendChild(cartItem);

        // attach increase/decrease event
        let decreasebtn = cartItem.querySelector(".decreasebtn");
        let increasebtn = cartItem.querySelector(".increasebtn");
        let quantitytext = cartItem.querySelector(".quantity");

        decreasebtn.addEventListener("click", function () {
          let quantity = parseInt(quantitytext.textContent);
          if (quantity > 1) {
            quantity--;
            quantitytext.textContent = quantity;
            updateprice(cartItem);
          } else {
            cartItem.remove();
          }
          updatespan();
        });

        increasebtn.addEventListener("click", function () {
          let quantity = parseInt(quantitytext.textContent);
          quantity++;
          quantitytext.textContent = quantity;
          updateprice(cartItem);
          updatespan();
        });

        // update total count
        updatespan();
      }
    });
  });
}

function updateprice(cartItem) {
  let priceelement = cartItem.querySelector(".price");
  let price = parseFloat(priceelement.getAttribute("data-price"));
  let quantityelement = parseInt(cartItem.querySelector(".quantity").textContent);
  let result = quantityelement * price;
  priceelement.textContent = "$" + result;
}

function updatespan() {
  let totalspan = 0;
  document.querySelectorAll(".quantity").forEach(function (quantity) {
    totalspan += parseInt(quantity.textContent);
  });

  const cartspan = document.querySelector(".span");
  cartspan.textContent = totalspan;
  cartspan.setAttribute("data-amountitem", totalspan);
}
