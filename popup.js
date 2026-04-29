// Elementen en Variabelen

const saveBtn = document.querySelector('.saveFocusPos');
const removeBtn = document.querySelector('.removeFocusPos');
const jumpBtn = document.querySelector('.jumpToFocus');
const toggleMenu = document.querySelector('.toggleMenu');

// Functies
// Logica

saveBtn.addEventListener('click', async () => { // wacht op klik, stuurt bericht naar content js om actie uit te voeren
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.tabs.sendMessage(tab.id, { action: 'saveFocusPos'});
});

removeBtn.addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.tabs.sendMessage(tab.id, { action: 'removeFocusPos'});
});

jumpBtn.addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.tabs.sendMessage(tab.id, { action: 'jumpToFocus'});
});

toggleMenu.addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.tabs.sendMessage(tab.id, { action: 'removeElement'});
});