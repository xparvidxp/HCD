// Elementen en Variabelen

let curActiveElement = document.activeElement;

let savedFocusPos = null;

// Functies

function updateActiveElement() { // curActiveElement wordt het actieve element op dat moment
    curActiveElement = document.activeElement;
    console.log('Active element updated:', curActiveElement);
}

function updateFocusPosition() { // sla de huidige focuspositie op in savedFocusPos
    savedFocusPos = curActiveElement;
    console.log('Focus position saved:', savedFocusPos);
}

// Logica

document.addEventListener('focusin', updateActiveElement); // Update curActiveElement zodra de focus verandert

// Console log

console.log('Content script loaded.');

// Bronnen:
// https://stackoverflow.com/questions/497094/how-do-i-find-out-which-dom-element-has-the-focus
