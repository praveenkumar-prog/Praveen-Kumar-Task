async function placeOrder(cart) {
    try {
        try {
            orderId = await createOrder(cart);
          } catch (err) {
            console.log("Create order failed:", err);
          }
  
      const paymentResult = await proceedtopayment(orderId);
  
      const summary = await ordersummarys(paymentResult);
  
      const walletResult = await updatewallet(summary);
  
      console.log(walletResult);
    } catch (err) {
      console.log(err);
    }
  }

  placeOrder()