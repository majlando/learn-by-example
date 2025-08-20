// Color Picker JS Example
const colorInput = document.getElementById('colorInput');
const colorDisplay = document.getElementById('colorDisplay');

if (colorInput && colorDisplay) {
  colorInput.addEventListener('input', function() {
    colorDisplay.textContent = `Selected Color: ${colorInput.value}`;
    colorDisplay.style.background = colorInput.value;
  });
}

// Feedback Form JS Example
const feedbackForm = document.getElementById('feedbackForm');
const feedbackResult = document.getElementById('feedbackResult');

if (feedbackForm && feedbackResult) {
  feedbackForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!name || !email || !message) {
      feedbackResult.textContent = 'Please fill in all fields.';
      feedbackResult.style.background = '#fff0f0';
      feedbackResult.style.color = '#a33';
      feedbackResult.style.display = 'block';
      return;
    }
    feedbackResult.textContent = `Thank you, ${name}! Your feedback has been received.`;
    feedbackResult.style.background = '#e6ffe6';
    feedbackResult.style.color = '#2d662d';
    feedbackResult.style.display = 'block';
    feedbackForm.reset();
  });
}
