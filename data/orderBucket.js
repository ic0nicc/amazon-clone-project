export let ordersBucket=JSON.parse(localStorage.getItem('ordersBucket'));

if(!ordersBucket){
  ordersBucket=[
    {
      orderDate:'June 14',
      total:'$75.77',
      orderId:'3ebe75dc-64d2-4137-8860-1f5a963e534b',
      items:[
        {
          pdtId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          arrivalDate:'June 23',
          quantity:2
        },{
          pdtId:'3ebe75dc-64d2-4137-8860-1f5a963e534b',
          arrivalDate:'June 23',
          quantity:1
        }
      ]
    },{
      orderDate:'June 14',
      total:'$75.77',
      orderId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      items:[
        {
          pdtId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
          arrivalDate:'June 23',
          quantity:2
        },{
          pdtId:'3ebe75dc-64d2-4137-8860-1f5a963e534b',
          arrivalDate:'June 23',
          quantity:4
        }
      ]
    }
  ];
}

export function saveOrderBucket(){
  localStorage.setItem('ordersBucket',JSON.stringify(ordersBucket));
}