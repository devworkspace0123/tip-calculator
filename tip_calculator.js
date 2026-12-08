
function calculate(){
  const bill_input = document.querySelector('.bill_amount');
  const tip_input = document.querySelector('.tip_percentage');

  const bill_amount_input = parseFloat(bill_input.value);
  const tip_percentage_input = parseFloat(tip_input.value);
  const calculation = bill_amount_input * (1 + tip_percentage_input / 100)
  document.querySelector('.display_total').innerHTML = `Total: ${calculation.toFixed(2)}`;

  bill_input.value = '';
  tip_input.value = '';


}


