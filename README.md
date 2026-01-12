# Example to Test Replacer - Chrome Extension

A Chrome extension that automatically replaces all instances of the word "example" with "test" on every web page you visit.

## Features

- 🔄 **Automatic Replacement**: Replaces "example" with "test" on all web pages
- 📝 **Case-Sensitive Matching**: Handles different cases:
  - `example` → `test`
  - `Example` → `Test`
  - `EXAMPLE` → `TEST`
- 🚀 **Dynamic Content Support**: Works with dynamically loaded content using MutationObserver
- 🛡️ **Safe Replacement**: Avoids replacing text in script tags, style tags, and editable content
- 💻 **Chrome Manifest V3**: Uses the latest Chrome extension manifest format

## Installation

### Load the Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in the top right corner)
3. Click **Load unpacked**
4. Select the directory containing this extension's files
5. The extension should now appear in your extensions list and be active

## Testing

### Test on a Sample Page

1. Create a test HTML file or visit any webpage containing the word "example"
2. You should see all instances of "example" replaced with "test"

### Quick Test HTML

Create a file named `test.html` with the following content and open it in Chrome:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Test Page</title>
</head>
<body>
    <h1>Example Test Page</h1>
    <p>This is an example paragraph with the word example multiple times.</p>
    <p>EXAMPLE should become TEST.</p>
    <p>Example should become Test.</p>
    <div id="dynamic-content"></div>
    <script>
        setTimeout(() => {
            document.getElementById('dynamic-content').innerHTML = 
                '<p>This is a dynamically loaded example.</p>';
        }, 2000);
    </script>
</body>
</html>
```

## File Structure

```
chrome-extension/
├── manifest.json       # Extension configuration (Manifest V3)
├── content.js          # Main script that performs text replacement
├── popup.html          # Extension popup UI
├── popup.js            # Popup functionality
├── icons/              # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md           # This file
```

## How It Works

1. **Content Script**: The `content.js` file is injected into every webpage
2. **DOM Traversal**: It walks through all text nodes in the DOM
3. **Text Replacement**: When it finds "example", it replaces it with "test" while preserving case
4. **Dynamic Monitoring**: A MutationObserver watches for new content added to the page
5. **Safe Handling**: Excludes script tags, style tags, and editable content from replacement

## Technical Details

- **Manifest Version**: 3
- **Permissions**: `<all_urls>` for host permissions
- **Content Script Injection**: Runs at `document_end` with `all_frames: true`
- **Case Handling**: Uses regex with case-insensitive matching and custom replacement logic

## Limitations

- Does not replace text within:
  - Script tags (`<script>`)
  - Style tags (`<style>`)
  - Content-editable elements
  - HTML attributes (only text content)

## Customization

To change the replacement words, edit the constants in `content.js`:

```javascript
const ORIGINAL_WORD = 'example';
const REPLACEMENT_WORD = 'test';
```

## Browser Compatibility

- Chrome (Manifest V3)
- Edge (Chromium-based)
- Other Chromium-based browsers

## License

This is a demonstration project for educational purposes.
