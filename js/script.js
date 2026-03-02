//Adjust the quantity of each item through  “+” and “-” buttons.
const minusButtons = document.querySelectorAll('.fa-minus-circle');
const plusButtons = document.querySelectorAll('.fa-plus-circle');
const quantityInputs = document.querySelectorAll('.quantity');

//event listener for minus buttons using es5 with let and const
for (let i = 0; i < minusButtons.length; i++) {
    minusButtons[i].addEventListener('click', function() {
        let currentQuantity = parseInt(quantityInputs[i].textContent);
        if (currentQuantity > 1) {
            quantityInputs[i].textContent = currentQuantity - 1;
            updateTotalPrice();
        }
    });
    ;
}

//event listener for plus buttons using es5 with let and const
for (let i = 0; i < plusButtons.length; i++) {
    plusButtons[i].addEventListener('click', function() {
        let currentQuantity = parseInt(quantityInputs[i].textContent);
        quantityInputs[i].textContent = currentQuantity + 1;
        updateTotalPrice();
    });
    
}

//Remove items from the cart when the user clicks on the trash icon.
const trashButtons = document.querySelectorAll('.fa-trash-alt');

//event listener for trash buttons using es5 with let and const
for (let icon of trashButtons) {
    icon.addEventListener('click', function() {
        icon.closest('.cart-item').remove();
        updateTotalPrice();
    });

}
    

//Calculate the total price of the items in the cart

function updateTotalPrice() {
    const totalPriceElement = document.querySelector('.total');
    let totalPrice = 0;
    const cartItems = document.querySelectorAll('.cart-item');
    for (let i = 0; i < cartItems.length; i++) {
        const priceElement = cartItems[i].querySelector('.unit-price');
        const quantityElement = cartItems[i].querySelector('.quantity');
        const price = parseFloat(priceElement.textContent.replace('$', ''));
        const quantity = parseInt(quantityElement.textContent);
        totalPrice += price * quantity;
    
        }
    totalPriceElement.textContent = totalPrice.toFixed(2) + ' $';
    }

updateTotalPrice();

//clickable  button that will change color accordingly
const heartButtons = document.querySelectorAll('.fa-heart');
//event listener for heart buttons using es5 with let and const
for (let heart of heartButtons) {
    heart.addEventListener('click', function() {        
        heart.classList.toggle('liked');
    });
}


    

