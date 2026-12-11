import {cart,saveToStorage} from "../data/cart.js"
import { products } from "../data/products.js";
import {deliveryDateString} from "./checkout.js";
import {totalPayableCents} from "./checkout.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import {deliveryOptions} from "../data/deliveryOptions.js";
import { ordersBucket } from "../data/orderBucket.js";


const ordersGridElement=document.querySelector('.orders-grid');

function getDeliveryDate(deliveryOptionId){
  const today=dayjs();
  deliveryOptions.forEach((deliveryOptionElement)=>{
    if(deliveryOptionId===deliveryOptionElement.id){
      let deliveryDays=deliveryOptionElement.deliveryDays;
      let deliveryDate=today.add(deliveryDays,'days');
      let deliveryDateString=deliveryDate.format('dddd, MMMM D');
    }
  });
  return deliveryDateString;
}


function addToOrders(cart){
  const today1=dayjs();

  const orderDate=today1.format('dddd, MMMM D');;
  const total=totalPayableCents/100;
  const orderId=crypto.randomUUID();
  let itemsList=[];
  cart.forEach((cartItem)=>{
    const pdtId=cartItem.productId;
    const quantity=cartItem.quantity;
    itemsList.push({
      productId:pdtId,
      arrivalDate:getDeliveryDate(cartItem.deliveryOptionId),
      quantity:quantity,     
    });
  });
  ordersBucket.push(
    {
      orderDate:orderDate,
      total:total,
      orderId:orderId,
      items:itemsList
    }
  )
  cart=[];
  saveToStorage();
  saveOrderBucket();

  renderOrders();
}
function renderOrders(){
  let ordersGridHtml='';
  ordersBucket.forEach((orderElement)=>{
    const orderId=orderElement.orderId;
    const orderDate=orderElement.orderDate;
    const total=orderElement.total;
    let orderItemHtml='';
    ordersGridHtml+=
      `
        <div class="order-container">
          
          <div class="order-header">
            <div class="order-header-left-section">
              <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>${orderDate}</div>
              </div>
              <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>$${total}</div>
              </div>
            </div>

            <div class="order-header-right-section">
              <div class="order-header-label">Order ID:</div>
              <div>${orderId}</div>
            </div>
          </div>

          <div class="order-details-grid-${orderId}">
          
          </div>
          <div class="product-actions">
              <a href="tracking.html">
                <button class="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>
        </div>
      `;
    ordersGridElement.innerHTML=ordersGridHtml;
    const orderDetailsGridElement=document.querySelector(`.order-details-grid-${orderId}`);

    let orderDetailsGridHtml='';

    (orderElement.items).forEach((orderItems)=>{
      let matchingPdt;
      products.forEach((pdtItem)=>{
        if(orderItems.pdtId===pdtItem.id){
          matchingPdt=pdtItem;
        }

      });
      const name=matchingPdt.name;
      const image=matchingPdt.image;
      const quantity=orderItems.quantity;
      orderDetailsGridHtml+=
        `
          <div class="product-name">
            ${name}
          </div>
          <div class="product-delivery-date">
            Arriving on: ${arrivalDate}
          </div>
          <div class="product-quantity">
            Quantity: ${quantity}
          </div>
          <button class="buy-again-button button-primary">
            <img class="buy-again-icon" src="images/icons/buy-again.png">
            <span class="buy-again-message">Buy it again</span>
          </button>
        `;
    });
    orderDetailsGridElement.innerHTML=orderDetailsGridHtml;
  });
}

renderOrders();