import { cart,removeFromCart } from "../data/cart.js";
import { products } from "../data/products.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { deliveryOptions } from "../data/deliveryOptions.js";
const orderSummaryElement=document.querySelector('.js-order-summary');




function renderCheckoutPage(){
  let checkoutHTML='';
  cart.forEach((cartItem)=>{
    const productId=cartItem.productId;
    let name,image,priceCents,quantity;
    products.forEach((product)=>{
      if(product.id===productId){
        name=product.name;
        image=product.image;
        priceCents=product.priceCents;
        quantity=cartItem.quantity;
      }
    });
    const pdt_delivery_id=cartItem.deliveryOptionId;
    let matching_delivery_days=null;
    deliveryOptions.forEach((deliveryOptions_object)=>{
      if(deliveryOptions_object.id===pdt_delivery_id){
        matching_delivery_days=deliveryOptions_object.deliveryDays;
      }
    })
    const now=dayjs();
    const req_date =now.add(matching_delivery_days,'days');
    const req_string=req_date.format('dddd, MMMM D');

    checkoutHTML+=`<div class="cart-item-container">
              <div class="delivery-date">
                Delivery date: ${req_string}
              </div>

              <div class="cart-item-details-grid">
                <img class="product-image"
                  src="${image}">

                <div class="cart-item-details">
                  <div class="product-name">
                    ${name}
                  </div>
                  <div class="product-price">
                    $${priceCents/100}
                  </div>
                  <div class="product-quantity">
                    <span>
                      Quantity: <span class="quantity-label">${quantity}</span>
                    </span>
                    <span class="update-quantity-link link-primary">
                      Update
                    </span>
                    <span data-pdt-id="${productId}" class="js-delete-quantity-link delete-quantity-link link-primary">
                      Delete
                    </span>
                  </div>
                </div>

                <div class="delivery-options">
                  <div class="delivery-options-title">
                    Choose a delivery option:
                  </div>
                  ${deliveryOptionsHTML(productId,cartItem)}              
                </div>
              </div>
            </div>`;
  });
  console.log(checkoutHTML);
  orderSummaryElement.innerHTML=checkoutHTML;
  document.querySelectorAll('.js-delete-quantity-link')
  .forEach((delElement)=>{
    delElement.addEventListener('click',()=>{
      const delPdtId=delElement.dataset.pdtId;
      removeFromCart(delPdtId);
      renderCheckoutPage();
    });
  });
}

function deliveryOptionsHTML(productId,cartItem){
  const today=dayjs();
  let deliveryOptionHTML='';
  deliveryOptions.forEach((deliveryOption)=>{
    let deliveryDays=deliveryOption.deliveryDays;
    let deliveryDate=today.add(deliveryDays,'days');
    let deliveryDateString=deliveryDate.format('dddd, MMMM D');
    let deliveryPriceCent=deliveryOption.priceCents;
    let deliveryPriceString=null;
    if(deliveryPriceCent===0){
      deliveryPriceString=`FREE Shipping`;
    }
    else{
      deliveryPriceString=`$${deliveryPriceCent/100}- Shipping`;
    }
    const isChecked=deliveryOption.id===cartItem.deliveryOptionId;
    let checkString;
    if(isChecked){
      checkString='checked';
    }
    else{
      checkString='';
    }
    deliveryOptionHTML+=
    `<div class="delivery-option">
      <input type="radio" ${checkString}
        class="delivery-option-input"
        name="delivery-option-1-${productId}">
      <div>
        <div class="delivery-option-date">
          ${deliveryDateString}
        </div>
        <div class="delivery-option-price">
          ${deliveryPriceString}
        </div>
      </div>
    </div>`;
  });
  return deliveryOptionHTML;
}
renderCheckoutPage();