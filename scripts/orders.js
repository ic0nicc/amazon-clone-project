import { products } from "../data/products.js";
import { ordersBucket } from "../data/orderBucket.js";


const ordersGridElement = document.querySelector('.orders-grid');


function renderOrders() {

  let ordersGridHtml = '';

  ordersBucket.forEach((orderElement) => {

    const orderId = orderElement.orderId;

    const orderDate = orderElement.orderDate;

    const total = Number(
      String(orderElement.total).replace('$', '')
    );

    let orderItemHtml = '';

    (orderElement.items).forEach((orderItems) => {

      const productId = orderItems.productId || orderItems.pdtId;

      const matchingPdt = products.find((pdtItem) => {
        return productId === pdtItem.id;
      });

      if (!matchingPdt) {
        console.error('Product not found:', productId);
        return;
      }

      const name = matchingPdt.name;

      const image = matchingPdt.image;

      const quantity = orderItems.quantity;

      const arrivalDate = orderItems.arrivalDate;

      orderItemHtml += `

        <div class="product-image-container">
          <img class="product-image" src="${image}">
        </div>

        <div class="product-details">

          <div class="product-name">
            ${name}
          </div>

          <div class="product-delivery-date">
            Arriving on: ${arrivalDate}
          </div>

          <div class="product-quantity">
            Quantity: ${quantity}
          </div>

          <button class="buy-again-button button-primary"
            data-product-id="${productId}">

            <img class="buy-again-icon"
              src="images/icons/buy-again.png">

            <span class="buy-again-message">
              Buy it again
            </span>

          </button>

        </div>

      `;

    });


    ordersGridHtml += `

      <div class="order-container">

        <div class="order-header">

          <div class="order-header-left-section">

            <div class="order-date">

              <div class="order-header-label">
                Order Placed:
              </div>

              <div>${orderDate}</div>

            </div>

            <div class="order-total">

              <div class="order-header-label">
                Total:
              </div>

              <div>$${total.toFixed(2)}</div>

            </div>

          </div>


          <div class="order-header-right-section">

            <div class="order-header-label">
              Order ID:
            </div>

            <div>${orderId}</div>

          </div>

        </div>

        
        <div class="order-details-grid order-details-grid-${orderId}">

          ${orderItemHtml}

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

  });

  ordersGridElement.innerHTML = ordersGridHtml;

}

renderOrders();