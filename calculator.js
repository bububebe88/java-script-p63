
function calculate() {
    let num1 = Number(document.getElementById('num1').value);
    let num2 = Number(document.getElementById('num2').value);

    let result = '';

    result += num1 + ' + ' + num2 + ' = ' + (num1 + num2) + '<br>';
    result += num1 + ' - ' + num2 + ' = ' + (num1 - num2) + '<br>';
    result += num1 + ' * ' + num2 + ' = ' + (num1 * num2) + '<br>';

    if (num2 !== 0) {
        result += num1 + ' / ' + num2 + ' = ' + (num1 / num2);
    } else {
        result += 'Ділити на нуль не можна!';
    }

    document.getElementById('result').innerHTML = result;
}
