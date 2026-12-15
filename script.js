const first = document.getElementById('first');
const second = document.getElementById('second');
const calBtn = document.getElementById('calculate');
const reBtn = document.getElementById('reset');

const oops = document.getElementById('options');
const resultDisplay = document.getElementById('result');

function arithmeticNum() {
    const firstVal = parseFloat(first.value);
    const secondVal = parseFloat(second.value);

    if (isNaN(firstVal) && isNaN(secondVal)) {
        alert("Please enter valid numbers in both fields.");
        return;
    }
    
  const oops=options.value;
  let result;
   if (oops === '+')
  {
     result = firstVal + secondVal;
  } else if (oops === '-'){
    result = firstVal - secondVal;
  } else if (oops ==='*'){
    result = firstVal * secondVal;
  } else if (oops === '%'){
    result = firstVal % secondVal;
  }else {
    alert('Please select a valid operator.');
    return;
  }

   if (resultDisplay) {
 resultDisplay.textContent = result;
  }
}

function resetFields() {
  first.value = '';
  second.value = '';
  options.selectedIndex = 0;
  if (resultDisplay) {
    resultDisplay.textContent = '';
  }
}

calBtn.addEventListener('click', arithmeticNum);
reBtn.addEventListener('click', resetFields);















