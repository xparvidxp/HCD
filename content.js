// Elementen en Variabelen

let curActiveElement = document.activeElement;

let savedFocusPos = null

// Functies

function updateActiveElement() { // curActiveElement wordt het actieve element op dat moment
    curActiveElement = document.activeElement;
    console.log('Active element updated:', curActiveElement);
}

function updateFocusPosition() { // sla de huidige focuspositie op in savedFocusPos
    const el = document.activeElement;
    
    if (!el) return; // stopt met code als el geen waarde heeft

    let selector;

    if (el.id) { // maakt van het element een selector, met fallbacks
        selector = `#${el.id}`;
    }
    else if (el.tagName === 'A' && el.getAttribute('href')) {
        selector = `a[href="${el.getAttribute('href')}"]`;
    }
    else {
        selector = el.tagName.toLowerCase();
    }

    savedFocusPos = selector;

    chrome.storage.local.set({
    focusPos: selector
    });

    console.log('Focus position saved as selector:', savedFocusPos);
}

function removeFocusPosition() { // sla de huidige focuspositie op in savedFocusPos
    savedFocusPos = null;
    chrome.storage.local.remove('focusPos', () => {
        console.log('Focus position removed.');
    });
}

function jumpFocusPosition() { // springt naar opgeslagen focuspositie als waarde geen null is
    const el = document.querySelector(savedFocusPos);

    el.focus(); 
    el.setAttribute('tabindex', '-1');  // element focusbaar maken als het nog niet focusbaar was
    el.scrollIntoView({ behavior: 'smooth', block: 'center' }); // scrollt naar element, smooth en gecentreerd
    console.log('Jumped to saved focus position:', el);
}

// Logica

document.addEventListener('focusin', updateActiveElement); // Update curActiveElement zodra de focus verandert

document.body.addEventListener('keydown', async (ev) => { // voert actie uit op basis van toetsenbord input
    if (ev.key == "S") {
        updateFocusPosition();
    }
});

document.body.addEventListener('keydown', async (ev) => {
    if (ev.key == "R") {
        removeFocusPosition();
    }
});

document.body.addEventListener('keydown', async (ev) => {
    if (ev.key == "J") {
        jumpFocusPosition();
    }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => { // voert actie uit op basis van popup.js bericht
if (message.action === 'saveFocusPos') {
    updateFocusPosition();  
    }
else if (message.action === 'removeFocusPos') {
    removeFocusPosition();
    }
else if (message.action === 'jumpToFocus') {
    jumpFocusPosition();
    }
});

chrome.storage.local.get(['focusPos'], (result) => { // laadt opgeslagen focuspositie in bij laden pagina
    if (result.focusPos) {
        savedFocusPos = result.focusPos;
        console.log('Loaded saved focus position:', savedFocusPos);
        
        setTimeout(() => {  // springt bij inladen pagina naar opgeslagen focuspositie
            jumpFocusPosition();
        }, 300);
    }
    });

// Bronnen:
// https://stackoverflow.com/questions/497094/how-do-i-find-out-which-dom-element-has-the-focus
// https://www.youtube.com/watch?v=TP-v0pW1c0E
// https://developer.chrome.com/docs/extensions/develop/concepts/messaging
// https://developer.chrome.com/docs/extensions/reference/api/storage