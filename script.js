// Utility Functions

// Text Formatter
function formatText(inputText) {
    if (!inputText) return '';
    return inputText
        .toLowerCase()
        .trim()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Number Validator
function isValidNumber(number, min = -Infinity, max = Infinity) {
    return typeof number === 'number' &&
        !isNaN(number) &&
        isFinite(number) &&
        number >= min &&
        number <= max;
}

// Array Filter
function filterArray(array, criteria) {
    return array.filter(item => {
        return Object.keys(criteria).every(key => {
            return item[key] === criteria[key];
        });
    });
}

// Date Formatter
function formatDate(date, format = 'long') {
    const d = new Date(date);
    if (isNaN(d.getTime())) return 'Invalid Date';
    
    const options = {
        year: 'numeric',
        month: format === 'short' ? 'short' : 'long',
        day: 'numeric'
    };
    
    return d.toLocaleDateString('en-US', options);
}

// Test data for array filtering
const testArray = [
    {name: "John", age: 25, city: "New York"},
    {name: "Jane", age: 30, city: "Boston"},
    {name: "Bob", age: 25, city: "Chicago"},
    {name: "Alice", age: 28, city: "New York"}
];

// Test functions with UI interaction
function testTextFormat() {
    const input = document.getElementById('text-input').value;
    const output = formatText(input);
    document.getElementById('text-output').textContent = `"${output}"`;
    logToConsole(`Text Format: Input="${input}", Output="${output}"`, 'success');
}

function testNumberValidation() {
    const number = parseFloat(document.getElementById('number-input').value);
    const min = parseFloat(document.getElementById('min-input').value);
    const max = parseFloat(document.getElementById('max-input').value);
    const output = isValidNumber(number, min, max);
    document.getElementById('number-output').textContent = output;
    logToConsole(`Number Validation: Input=${number}, Min=${min}, Max=${max}, Output=${output}`, output ? 'success' : 'error');
}

function testArrayFilter() {
    const criteriaValue = document.getElementById('array-criteria').value;
    const [key, value] = criteriaValue.split(':');
    const criteria = {[key]: isNaN(value) ? value : parseInt(value)};
    const output = filterArray(testArray, criteria);
    document.getElementById('array-output').textContent = JSON.stringify(output);
    logToConsole(`Array Filter: Criteria=${JSON.stringify(criteria)}, Output=${JSON.stringify(output)}`, 'success');
}

function testDateFormat() {
    const date = document.getElementById('date-input').value;
    const format = document.getElementById('date-format').value;
    const output = formatDate(date, format);
    document.getElementById('date-output').textContent = `"${output}"`;
    logToConsole(`Date Format: Input=${date}, Format=${format}, Output=${output}`, 'success');
}

// Console logging function
function logToConsole(message, type = 'info') {
    const consoleLogs = document.getElementById('console-logs');
    const logEntry = document.createElement('div');
    logEntry.className = `log-entry ${type}`;
    logEntry.textContent = message;
    consoleLogs.appendChild(logEntry);
    consoleLogs.scrollTop = consoleLogs.scrollHeight;
}

// Initialize the page with sample tests
function initializeTests() {
    logToConsole('Initializing GitHub Copilot Prompt Techniques Demo...', 'info');
    logToConsole('Testing utility functions with sample inputs...', 'info');
    logToConsole('', 'info');
    
    // Run initial tests
    testTextFormat();
    testNumberValidation();
    testArrayFilter();
    testDateFormat();
    
    logToConsole('', 'info');
    logToConsole('All functions initialized successfully! Try modifying the inputs and run tests again.', 'success');
}

// Add event listeners for input fields
function setupEventListeners() {
    // Add Enter key support for input fields
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                // Find the closest card and click its button
                const card = this.closest('.card');
                const button = card.querySelector('button');
                if (button) button.click();
            }
        });
    });
    
    // Add animation to cards on scroll
    const cards = document.querySelectorAll('.card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    cards.forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

// Run initialization when page loads
window.onload = function() {
    initializeTests();
    setupEventListeners();
};