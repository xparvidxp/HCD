// Elementen en Variabelen

let curActiveElement = document.activeElement;
let savedFocusPos = null;

const jumpSound = new Audio(chrome.runtime.getURL('Assets/freesound_community-short-beep-tone-47916.mp3'));
const removedSound = new Audio(chrome.runtime.getURL('Assets/Elevenlabs_removed-saved-focus.mp3'));
const saveSound = new Audio(chrome.runtime.getURL('Assets/Elevenlabs_saved-focus.mp3'));

// Functies

function updateActiveElement() {
    curActiveElement = document.activeElement;
    console.log('Active element updated:', curActiveElement);
}

function getSelectorFromElement(el) {
    if (!el) return null;

    if (el.id) {
        return `#${el.id}`;
    }

    if (el.tagName === 'A' && el.getAttribute('href')) {
        return `a[href="${el.getAttribute('href')}"]`;
    }

    if (el.getAttribute('aria-label')) {
        return `${el.tagName.toLowerCase()}[aria-label="${el.getAttribute('aria-label')}"]`;
    }

    return el.tagName.toLowerCase();
}

function updateFocusPosition() {
    const el = document.activeElement;
    if (!el) return;

    const selector = getSelectorFromElement(el);
    if (!selector) return;

    savedFocusPos = selector;

    chrome.storage.local.set({ focusPos: selector }, () => {
        console.log('Focus position saved as selector:', savedFocusPos);
    });
}

function removeFocusPosition() {
    savedFocusPos = null;

    chrome.storage.local.remove('focusPos', () => {
        console.log('Focus position removed.');
    });
}

function jumpFocusPosition() {
    if (!savedFocusPos) {
        console.log('No saved focus position.');
        return;
    }

    const el = document.querySelector(savedFocusPos);

    if (!el) {
        console.log('Element not found for selector:', savedFocusPos);
        return;
    }

    if (!el.matches('a, button, input, textarea, select, [tabindex]')) {
        el.setAttribute('tabindex', '-1');
    }

    el.focus();
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    console.log('Jumped to saved focus position:', el);
}

function loadSavedFocusPosition() {
    chrome.storage.local.get(['focusPos'], (result) => {
        if (result.focusPos) {
            savedFocusPos = result.focusPos;
            console.log('Loaded saved focus position:', savedFocusPos);

            // Kleine vertraging voor dynamische pagina's
            setTimeout(() => {
                jumpFocusPosition();
            }, 300);
        } else {
            console.log('No saved focus position found in storage.');
        }
    });
}

// Logica

document.addEventListener('focusin', updateActiveElement);

document.body.addEventListener('keydown', (ev) => {
    if (ev.key === 'S') {
        updateFocusPosition();
        saveSound.play().catch(() => {});
    } else if (ev.key === 'R') {
        removeFocusPosition();
        removedSound.play().catch(() => {});
    } else if (ev.key === 'J') {
        jumpFocusPosition();
        jumpSound.play().catch(() => {});
    }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'saveFocusPos') {
        updateFocusPosition();
        sendResponse?.({ ok: true });
    } else if (message.action === 'removeFocusPos') {
        removeFocusPosition();
        sendResponse?.({ ok: true });
    } else if (message.action === 'jumpToFocus') {
        jumpFocusPosition();
        sendResponse?.({ ok: true });
    }
});

// Laad opgeslagen voorkeur zodra content script start
loadSavedFocusPosition();

// Bronnen:
// https://stackoverflow.com/questions/497094/how-do-i-find-out-which-dom-element-has-the-focus
// https://www.youtube.com/watch?v=TP-v0pW1c0E
// https://developer.chrome.com/docs/extensions/develop/concepts/messaging
// https://developer.chrome.com/docs/extensions/reference/api/storage