
import { cart, removeFromCart, updateDeliveryOption, saveToStorage } from "../data/cart.js";
import { products } from "../data/products.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { deliveryOptions } from "../data/deliveryOptions.js";
import { ordersBucket, saveOrderBucket } from "../data/orderBucket.js";

const orderSummaryElement = document.querySelector('.js-order-summary');

import '../data/car.js';


function renderCheckoutPage() {
  let checkoutHTML = '';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    let matchingProduct = products.find((product) => {
      return product.id === productId;
    });

    if (!matchingProduct) return;

    const name = matchingProduct.name;
    const image = matchingProduct.image;
    const priceCents = matchingProduct.priceCents;
    const quantity = cartItem.quantity;

    const pdt_delivery_id = cartItem.deliveryOptionId;

    const matchingDeliveryOption = deliveryOptions.find((option) => {
      return option.id === pdt_delivery_id;
    });

    const now = dayjs();

    const req_date = now.add(
      matchingDeliveryOption.deliveryDays,
      'days'
    );

    const req_string = req_date.format('dddd, MMMM D');

    checkoutHTML += `
      <div class="cart-item-container">

        <div class="delivery-date">
          Delivery date: ${req_string}
        </div>

        <div class="cart-item-details-grid">

          <img class="product-image" src="${image}">

          <div class="cart-item-details">

            <div class="product-name">
              ${name}
            </div>

            <div class="product-price">
              $${priceCents / 100}
            </div>

            <div class="product-quantity">
              <span>
                Quantity:
                <span class="quantity-label">${quantity}</span>
              </span>

              <span class="update-quantity-link link-primary">
                Update
              </span>

              <span
                data-pdt-id="${productId}"
                class="js-delete-quantity-link delete-quantity-link link-primary">
                Delete
              </span>
            </div>

          </div>

          <div class="delivery-options">

            <div class="delivery-options-title">
              Choose a delivery option:
            </div>

            ${deliveryOptionsHTML(productId, cartItem)}

          </div>

        </div>
      </div>
    `;
  });

  orderSummaryElement.innerHTML = checkoutHTML;

  document.querySelectorAll('.js-delete-quantity-link')
    .forEach((delElement) => {

      delElement.addEventListener('click', () => {

        const delPdtId = delElement.dataset.pdtId;

        removeFromCart(delPdtId);

        renderCheckoutPage();
        calculatePayable();

      });

    });


  document.querySelectorAll('.js-delivery-option')
    .forEach((deliveryOptionElement) => {

      deliveryOptionElement.addEventListener('click', () => {

        const deliveryOptionId =
          deliveryOptionElement.dataset.deliveryOptionId;

        const productId =
          deliveryOptionElement.dataset.productId;

        updateDeliveryOption(productId, deliveryOptionId);

        calculatePayable();
        renderCheckoutPage();

      });

    });

}


function deliveryOptionsHTML(productId, cartItem) {

  const today = dayjs();

  let deliveryOptionHTML = '';

  deliveryOptions.forEach((deliveryOption) => {

    let deliveryDays = deliveryOption.deliveryDays;

    let deliveryDate = today.add(deliveryDays, 'days');

    let deliveryDateString = deliveryDate.format('dddd, MMMM D');

    let deliveryPriceCent = deliveryOption.priceCents;

    let deliveryPriceString = null;

    if (deliveryPriceCent === 0) {
      deliveryPriceString = `FREE Shipping`;
    }
    else {
      deliveryPriceString = `$${deliveryPriceCent / 100} - Shipping`;
    }

    const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

    let checkString;

    if (isChecked) {
      checkString = 'checked';
    }
    else {
      checkString = '';
    }

    deliveryOptionHTML += `
      <div class="delivery-option js-delivery-option"
        data-product-id="${productId}"
        data-delivery-option-id="${deliveryOption.id}">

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

      </div>
    `;

  });

  return deliveryOptionHTML;

}


function calculatePayable() {

  const paymentSummaryElement =
    document.querySelector('.js-payment-summary');

  let basePriceCents = 0;
  let shippingPriceCents = 0;

  cart.forEach((cartItem) => {

    const matchingProduct = products.find((productItem) => {
      return cartItem.productId === productItem.id;
    });

    const matchingDeliveryOption = deliveryOptions.find((deliveryOption) => {
      return cartItem.deliveryOptionId === deliveryOption.id;
    });

    if (!matchingProduct || !matchingDeliveryOption) return;

    basePriceCents += cartItem.quantity * matchingProduct.priceCents;

    shippingPriceCents += matchingDeliveryOption.priceCents;

  });

  const totalBeforeTaxCents = shippingPriceCents + basePriceCents;

  const taxCents = 0.1 * totalBeforeTaxCents;

  const totalPayableCents = totalBeforeTaxCents + taxCents;

  paymentSummaryElement.innerHTML = `

    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div>Items (${cart.reduce((total, item) => total + item.quantity, 0)}):</div>
      <div class="payment-summary-money">
        $${basePriceCents / 100}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money">
        $${shippingPriceCents / 100}
      </div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money">
        $${totalBeforeTaxCents / 100}
      </div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money">
        $${taxCents / 100}
      </div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money">
        $${totalPayableCents / 100}
      </div>
    </div>

    <button class="place-order-button button-primary js-place-order">
      Place your order
    </button>

  `;


  document.querySelector('.js-place-order')
    .addEventListener('click', () => {

      if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
      }

      const today = dayjs();

      const orderDate = today.format('dddd, MMMM D');

      const orderId = crypto.randomUUID();

      const total = totalPayableCents / 100;

      let itemsList = [];

      cart.forEach((cartItem) => {

        const arrivalDate = getDeliveryDate(cartItem.deliveryOptionId);

        itemsList.push({
          productId: cartItem.productId,
          arrivalDate: arrivalDate,
          quantity: cartItem.quantity
        });

      });

      ordersBucket.push({
        orderDate: orderDate,
        total: total,
        orderId: orderId,
        items: itemsList
      });

      saveOrderBucket();

      
      cart.length = 0;

      saveToStorage();

      window.location.href = 'orders.html';

    });

}


function getDeliveryDate(deliveryOptionId) {

  const matchingOption = deliveryOptions.find((option) => {
    return option.id === deliveryOptionId;
  });

  const today = dayjs();

  const deliveryDate = today.add(
    matchingOption.deliveryDays,
    'days'
  );

  return deliveryDate.format('dddd, MMMM D');

}


renderCheckoutPage();
calculatePayable();
