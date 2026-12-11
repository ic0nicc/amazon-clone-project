export let cart=JSON.parse(localStorage.getItem('cart'));

if(!cart){
  cart=[{
      productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity:2,
      deliveryOptionId:'1'
  },{
    productId:'54e0eccd-8f36-462b-b68a-8182611d9add',
    quantity:4,
    deliveryOptionId:'2'
  }];
}
export function addToCart(productId){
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
      quantity:selectQuantity,
      deliveryOptionId:'1'
      });
    }
  saveToStorage();
}
export function removeFromCart(delPdtId){
  cart.forEach((cartItem,index)=>{
    if(cartItem.productId===delPdtId){
      cart.splice(index,1);
    }
  });
  saveToStorage();
}
export function saveToStorage(){
  localStorage.setItem('cart',JSON.stringify(cart));
}
export function updateDeliveryOption(productId, deliveryOptionId){
  cart.forEach((cartItem)=>{
    if(cartItem.productId===productId){
      cartItem.deliveryOptionId=deliveryOptionId;
    }
  });
  saveToStorage();
}