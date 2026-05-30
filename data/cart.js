export const cart=[];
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
      quantity:selectQuantity
      });
    }
}