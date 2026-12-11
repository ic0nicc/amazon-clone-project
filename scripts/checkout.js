import { cart,removeFromCart, updateDeliveryOption } from "../data/cart.js";
import { products } from "../data/products.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { deliveryOptions } from "../data/deliveryOptions.js";
const orderSummaryElement=document.querySelector('.js-order-summary');

import '../data/car.js';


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
  orderSummaryElement.innerHTML=checkoutHTML;
  document.querySelectorAll('.js-delete-quantity-link')
  .forEach((delElement)=>{
    delElement.addEventListener('click',()=>{
      const delPdtId=delElement.dataset.pdtId;
      removeFromCart(delPdtId);
      renderCheckoutPage();
      calculatePayable();
    });
  });

  document.querySelectorAll('.js-delivery-option')
  .forEach((deliveryOptionElement)=>{    
    deliveryOptionElement.addEventListener('click',()=>{
      const deliveryOptionId=deliveryOptionElement.dataset.deliveryOptionId;
      const productId=deliveryOptionElement.dataset.productId;
      updateDeliveryOption(productId,deliveryOptionId);
      calculatePayable();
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
    export let deliveryDateString=deliveryDate.format('dddd, MMMM D');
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
    `<div class="delivery-option js-delivery-option"
    data-product-id="${productId}" data-delivery-option-id="${deliveryOption.id}">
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
function calculatePayable(){
  const paymentSummaryElement=document.querySelector('.js-payment-summary');

  let basePriceCents=0;
  let shippingPriceCents=0;
  let matchingProduct;
  cart.forEach((cartItem)=>{
    let productId=cartItem.productId;   
    products.forEach((productItem)=>{
      if(cartItem.productId===productItem.id){
        matchingProduct=productItem;
      }
    });
    basePriceCents=basePriceCents+(cartItem.quantity*matchingProduct.priceCents);
    let matchingDeliveryOption;
    deliveryOptions.forEach((deliveryOption)=>{
      if(cartItem.deliveryOptionId===deliveryOption.id){
        matchingDeliveryOption=deliveryOption;
      }
    });
    shippingPriceCents=shippingPriceCents+(matchingDeliveryOption.priceCents);
  });
  const totalBeforeTaxCents=(shippingPriceCents+basePriceCents);
  const taxCents=0.1*totalBeforeTaxCents;
  export const totalPayableCents=totalBeforeTaxCents+taxCents;
  paymentSummaryElement.innerHTML=`
    <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (3):</div>
            <div class="payment-summary-money">$${basePriceCents/100}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${shippingPriceCents/100}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${totalBeforeTaxCents/100}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${taxCents/100}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${totalPayableCents/100}</div>
          </div>

          <button class="place-order-button button-primary">
            Place your order
          </button>  
  `;
}
renderCheckoutPage();
calculatePayable();