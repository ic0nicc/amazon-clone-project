import {cart} from '../data/cart.js';
import {products} from '../data/products.js';
const pdtGridElement=document.querySelector('.js-products-grid');
let productsHTML='';
products.forEach((pdtObject,index)=>{
  productsHTML=productsHTML+`<div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${pdtObject.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">${pdtObject.name}</div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${pdtObject.rating.stars*10}.png">
            <div class="product-rating-count link-primary">${pdtObject.rating.count}</div>
          </div>

          <div class="product-price">
            ${pdtObject.priceCents/100}
          </div>

          <div class="product-quantity-container">
            <select class="js-quantity-selector-${pdtObject.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id="${pdtObject.id}">
            Add to Cart
          </button>
        </div>`
});
const cartQuantityElement=document.querySelector('.cart-quantity');
pdtGridElement.innerHTML=productsHTML;
document.querySelectorAll('.js-add-to-cart').forEach((buttonElement)=>{
  buttonElement.addEventListener('click',()=>{
    const productId=buttonElement.dataset.productId;
    const selectElement=document.querySelector(`.js-quantity-selector-${productId}`);
    const selectQuantity=Number(selectElement.value);
    let flag=false;
    cart.forEach((cartProduct)=>{
      if(cartProduct.productId===productId){
        flag=true;
        cartProduct.quantity=cartProduct.quantity+selectQuantity;
      }
    });
    if(flag===false){
      cart.push({
      productId:productId,
      quantity:selectQuantity
      });
    }
    let totalCartItems=0;
    cart.forEach((cartProduct) => {
      totalCartItems=totalCartItems+cartProduct.quantity;
    });
    cartQuantityElement.innerText=totalCartItems;
  });
});

console.log(cart);