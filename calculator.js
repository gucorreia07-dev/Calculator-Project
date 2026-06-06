let display = document.getElementById('display');
let buttons = document.querySelectorAll('button');

buttons.forEach(function(button) {
    button.addEventListener('click', function() {
        let value = button.textContent;
        if (value === 'AC') {
            display.value = '';
        } else if (value === 'C') {
            display.value = display.value.slice(0, -1);
        } else if (value === '=') {
            display.value = eval(display.value);
        } else {
            display.value += value;
        }
    });
});
if (display.value === '13') {
    alert('Make the L!');
}