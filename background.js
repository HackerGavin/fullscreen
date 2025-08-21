chrome.commands.onCommand.addListener(function(command) {
    if (command === "toggle_fullscreen") {
        // Run script in the current active tab
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            chrome.tabs.executeScript(tabs[0].id, { code: `
                document.body.requestFullscreen().catch(err => console.error(err));
                chrome.runtime.sendMessage({ action: "resize_window" });
            ` });
        });
    }
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.action === "resize_window") {
        chrome.windows.getCurrent((window) => {
            let updateInfo = {
                left: window.left,
                top: window.top,
                width: window.width,
                height: window.height
            };
            chrome.windows.update(window.id, updateInfo, () => {
                if (chrome.runtime.lastError) {
                    console.log("Error updating window:", chrome.runtime.lastError);
                }
            });
        });
    }
});
