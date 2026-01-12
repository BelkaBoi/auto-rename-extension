# Quick Start Guide

## 🚀 3-Step Installation

### Step 1: Open Chrome Extensions
Type `chrome://extensions/` in Chrome's address bar and press Enter

### Step 2: Enable Developer Mode
Toggle the "Developer mode" switch in the top-right corner

### Step 3: Load the Extension
1. Click **"Load unpacked"**
2. Navigate to this folder
3. Click **"Select Folder"**

## ✅ Verify It Works

Open `test.html` in Chrome - you should see "example" replaced with "test"!

## 📖 Need More Help?

- **Full Documentation**: See `README.md`
- **Detailed Installation**: See `INSTALLATION.md`
- **Project Overview**: See `PROJECT_OVERVIEW.md`

## 🎯 What This Extension Does

Automatically replaces:
- `example` → `test`
- `Example` → `Test`
- `EXAMPLE` → `TEST`

On every web page you visit!

## 🛠️ Customize

Edit `content.js` to change the words:

```javascript
const ORIGINAL_WORD = 'example';
const REPLACEMENT_WORD = 'test';
```

Then refresh the extension in `chrome://extensions/`
