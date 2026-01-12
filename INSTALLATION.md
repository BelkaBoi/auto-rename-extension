# Installation Guide

## Quick Start

Follow these simple steps to install and test the Chrome extension:

### Step 1: Download the Extension

Download or clone this repository to your local machine.

### Step 2: Open Chrome Extensions Page

1. Open Google Chrome
2. Navigate to `chrome://extensions/`
3. Or click the three dots menu → More Tools → Extensions

### Step 3: Enable Developer Mode

1. Look for the **Developer mode** toggle in the top-right corner
2. Click to enable it

### Step 4: Load the Extension

1. Click the **Load unpacked** button (appears after enabling Developer mode)
2. Navigate to the folder containing this extension
3. Select the folder and click **Select Folder** (or **Open**)

### Step 5: Verify Installation

1. You should see "Example to Test Replacer" in your extensions list
2. The extension should be enabled (toggle switch is blue/on)
3. You should see the extension icon in your Chrome toolbar

### Step 6: Test the Extension

#### Option 1: Use the included test file
1. Open the `test.html` file in Chrome
2. You should see all instances of "example" replaced with "test"

#### Option 2: Test on any website
1. Visit any website that contains the word "example"
2. Common test sites:
   - Wikipedia pages about examples
   - Dictionary definitions
   - Tutorial websites
3. Observe that "example" is replaced with "test"

#### Option 3: Create your own test
Create a simple HTML file:

```html
<!DOCTYPE html>
<html>
<head><title>Test</title></head>
<body>
    <h1>Example Test</h1>
    <p>This is an example. Here's another EXAMPLE.</p>
</body>
</html>
```

Save and open in Chrome.

## Troubleshooting

### Extension Not Working

1. **Refresh the page**: After loading the extension, refresh any open tabs
2. **Check permissions**: Ensure the extension has permission for `<all_urls>`
3. **Check console**: Open DevTools (F12) → Console tab to check for errors

### Extension Not Showing

1. Verify Developer mode is enabled
2. Check that the extension is enabled (toggle switch)
3. Click the puzzle piece icon in Chrome toolbar to see all extensions

### Changes Not Applied

1. After modifying extension files, click the refresh icon (↻) on the extension card in `chrome://extensions/`
2. Reload any open tabs to see changes

## Uninstalling

1. Go to `chrome://extensions/`
2. Find "Example to Test Replacer"
3. Click **Remove**
4. Confirm removal

## Browser Requirements

- Google Chrome (version 88 or higher recommended)
- Manifest V3 support
- Chromium-based browsers (Edge, Brave, etc.) should also work

## Privacy & Permissions

This extension:
- ✅ Runs locally in your browser
- ✅ Does not collect or transmit any data
- ✅ Does not make external network requests
- ✅ Only modifies text content on web pages you visit
- ✅ Source code is fully visible and auditable

## Need Help?

Check the README.md file for more detailed information about how the extension works.
