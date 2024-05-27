function AddToCartButton({ productId } : {productId: number}) {
  const formData = {
    productId: productId,
    userId: 1
  };

  const pressed = () => {
    fetch('http://localhost:3000/cart', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log(data);
      })
      .catch(error => {
        console.error('There has been a problem with your fetch operation:', error);
      });
  };

  return (
    <button onClick={ pressed }>Add to cart</button>
  );
}

export default AddToCartButton;
