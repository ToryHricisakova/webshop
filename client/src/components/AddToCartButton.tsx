import { useCartNumber } from "../components/CartContext"

function AddToCartButton({ productId } : {productId: number}) {
  const { updateCartNumber } = useCartNumber();
  const userId: number = parseInt(localStorage.getItem('userId') || '0');

  const formData = {
    productId: productId,
    userId: userId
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
        updateCartNumber();
      })
      .catch(error => {
        console.error('There has been a problem with your fetch operation:', error);
      });

  };

  return (
    <button className="card-button" onClick={ pressed }>Add to cart</button>
  );
}

export default AddToCartButton;
