// Color Picker JS Example
const colorInput = document.getElementById('colorInput');
const colorDisplay = document.getElementById('colorDisplay');

colorInput.addEventListener('input', function() {
  colorDisplay.textContent = `Selected Color: ${colorInput.value}`;
  colorDisplay.style.background = colorInput.value;
});
