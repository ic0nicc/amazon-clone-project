function Cart(localStorageKey){
  const cart={
  cartItems:undefined, //it initialises a cart var to store the cartItems.

  loadCart:function(){
    this.cartItems=JSON.parse(localStorage.getItem(localStorageKey));

    if(!(this.cartItems)){
      this.cartItems=[{
          productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
          quantity:2,
          deliveryOptionId:'1'
      },{
        productId:'54e0eccd-8f36-462b-b68a-8182611d9add',
        quantity:4,
        deliveryOptionId:'2'
      }];
    }
  },
  saveToStorage:function(){
    localStorage.setItem(localStorageKey,JSON.stringify(this.cartItems));
  },

  addToCart:function(productId){
    // const selectElement=document.querySelector(`.js-quantity-selector-${productId}`);
    //   const selectQuantity=Number(selectElement.value);
      let flag=false;
      this.cartItems.forEach((cartProduct)=>{
        if(cartProduct.productId===productId){
          flag=true;
          cartProduct.quantity=cartProduct.quantity+1;
        }   
      });
      if(flag===false){
        this.cartItems.push({
        productId:productId,
        quantity:1,
        deliveryOptionId:'1'
        });
      }
    this.saveToStorage();
  },
  removeFromCart:function(delPdtId){
    this.cartItems.forEach((cartItem,index)=>{
      if(cartItem.productId===delPdtId){
        this.cartItems.splice(index,1);
      }
    });
    this.saveToStorage();
  },
  updateDeliveryOption:function(productId, deliveryOptionId){
    this.cartItems.forEach((cartItem)=>{
      if(cartItem.productId===productId){
        cartItem.deliveryOptionId=deliveryOptionId;
      }
    });
    this.saveToStorage();
  }
  
};
return cart;
}

const cart=Cart('1');
const businessCart=Cart('2');
cart.loadCart();
cart.addToCart('10ed8504-57db-433c-b0a3-fc71a35c88a1');
businessCart.loadCart();
console.log(cart);
console.log(businessCart);