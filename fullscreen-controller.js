class FullscreenController {
    constructor(element) {
        element.addEventListener("click", this.onClicked.bind(this));
        this.icons = Array.from(element.children);
    }

    async onClicked() {
        // Make the window fullscreen
        await document.body.requestFullscreen();

        // Exit fullscreen (simulate resizing window)
        chrome.runtime.sendMessage({ action: "resize_window" });
    }
}

// Attach to document body for demo
const controller = new FullscreenController(document.body);
