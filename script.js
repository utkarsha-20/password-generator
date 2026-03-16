const passwordDisplay = document.getElementById('password');
const copyBtn = document.getElementById('copy-btn');
const generateBtn = document.getElementById('generate-btn');
const lengthSlider = document.getElementById('length');
const lengthValue = document.getElementById('length-value');
const uppercaseCheckbox = document.getElementById('uppercase');
const lowercaseCheckbox = document.getElementById('lowercase');
const numbersCheckbox = document.getElementById('numbers');
const symbolsCheckbox = document.getElementById('symbols');
const message = document.getElementById('message');

const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
const numberChars = '0123456789';
const symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

lengthSlider.addEventListener('input', () => {
    lengthValue.textContent = lengthSlider.value;
});

generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);

function generatePassword() {
    let charset = '';
    
    if (uppercaseCheckbox.checked) charset += uppercaseChars;
    if (lowercaseCheckbox.checked) charset += lowercaseChars;
    if (numbersCheckbox.checked) charset += numberChars;
    if (symbolsCheckbox.checked) charset += symbolChars;
    
    if (charset === '') {
        showMessage('Please select at least one character type', 'error');
        return;
    }
    
    let password = '';
    const length = parseInt(lengthSlider.value);
    
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password += charset[randomIndex];
    }
    
    passwordDisplay.value = password;
    showMessage('Password generated successfully!', 'success');
}

function copyToClipboard() {
    if (!passwordDisplay.value) {
        showMessage('No password to copy', 'error');
        return;
    }
    
    navigator.clipboard.writeText(passwordDisplay.value)
        .then(() => {
            showMessage('Password copied to clipboard!', 'success');
        })
        .catch(() => {
            showMessage('Failed to copy password', 'error');
        });
}

function showMessage(text, type) {
    message.textContent = text;
    message.className = `message ${type}`;
    
    setTimeout(() => {
        message.textContent = '';
        message.className = 'message';
    }, 3000);
}

// Generate initial password on page load
window.addEventListener('load', generatePassword);
