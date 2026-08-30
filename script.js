/* ==========================================================
   Homework 7 — Interactive DOM Project
   All JS in a separate file, no inline onclick attributes,
   readable variable names, no console errors on load.
   ========================================================== */


/* ----------------------------------------------------------
   1. BUTTON CHANGES CONTENT
   addEventListener('click') visibly updates text on the page.
   ---------------------------------------------------------- */

var facts = [
    'A fully loaded dry-bulk tanker can weigh up to 80,000 lbs.',
    'Pneumatic trailers use compressed air to unload powder products like flour and cement.',
    'The average long-haul trucker drives about 125,000 miles per year.',
    'PTO-driven blowers can generate air pressure over 15 PSI to push product through discharge lines.',
    'IFTA (International Fuel Tax Agreement) requires quarterly fuel tax reporting across all jurisdictions.'
];

var factIndex = 0;
var factDisplay = document.getElementById('fact-display');
var factButton = document.getElementById('fact-button');

factButton.addEventListener('click', function () {
    factIndex = (factIndex + 1) % facts.length;
    factDisplay.textContent = facts[factIndex];
});


/* ----------------------------------------------------------
   2. STYLE CHANGES ON INPUT
   An element's CSS style changes in real time as the user
   types into an input field.
   ---------------------------------------------------------- */

var colorInput = document.getElementById('color-input');
var colorPreview = document.getElementById('color-preview');

colorInput.addEventListener('input', function () {
    var colorValue = colorInput.value.trim();

    if (colorValue === '') {
        colorPreview.style.backgroundColor = '#e0dcd2';
        colorPreview.style.borderColor = '#ccc';
        colorPreview.style.color = '#555';
    } else {
        colorPreview.style.backgroundColor = colorValue;
        colorPreview.style.borderColor = colorValue;
        colorPreview.style.color = '#fff';
    }
});


/* ----------------------------------------------------------
   3. DYNAMIC LIST
   Items are added using createElement + appendChild.
   Items can also be removed (bonus).
   ---------------------------------------------------------- */

var listInput = document.getElementById('list-input');
var addButton = document.getElementById('add-button');
var dynamicList = document.getElementById('dynamic-list');
var emptyMsg = document.getElementById('empty-msg');

addButton.addEventListener('click', function () {
    addItem();
});

// Also allow pressing Enter in the input to add
listInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        addItem();
    }
});

function addItem() {
    var text = listInput.value.trim();
    if (text === '') return;

    // Create the list item
    var listItem = document.createElement('li');

    // Create text node
    var itemText = document.createElement('span');
    itemText.textContent = text;

    // Create remove button
    var removeButton = document.createElement('button');
    removeButton.textContent = '\u00D7';        // × character
    removeButton.className = 'remove-btn';
    removeButton.setAttribute('aria-label', 'Remove ' + text);

    removeButton.addEventListener('click', function () {
        dynamicList.removeChild(listItem);
        updateEmptyMessage();
    });

    listItem.appendChild(itemText);
    listItem.appendChild(removeButton);
    dynamicList.appendChild(listItem);

    listInput.value = '';
    listInput.focus();
    updateEmptyMessage();
}

function updateEmptyMessage() {
    if (dynamicList.children.length === 0) {
        emptyMsg.style.display = 'block';
    } else {
        emptyMsg.style.display = 'none';
    }
}
