const basket = [];

function addFruits(){
  const fruit = prompt('Enter a fruit name!')
  if (fruit) {
  basket.push(fruit);
  alert('Fruit added!');
  } else {
    alert('Please enter a fruit!')
  } 
}

function viewBasket(){
  if (basket.length === 0){
  alert('Your basket is empty')  
  } else {
    basket.join('\n')
  }
  alert(basket)
}
