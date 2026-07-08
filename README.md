# js-beautify for VSCode/VSCodium

Format JavaScript, CSS, and HTML code using [js-beautify](https://github.com/beautifier/js-beautify). Privacy-first, no external API calls.

## Features

- ✅ Format JavaScript, TypeScript, CSS, SCSS, Less, and HTML
- ✅ Full document and selection formatting
- ✅ Configurable via VSCode settings
- ✅ Works offline - no external calls
- ✅ Compatible with VSCode and VSCodium
- ✅ Keyboard shortcut: `Ctrl+Shift+B` (Windows/Linux) / `Cmd+Shift+B` (Mac)

## Installation

### From VSIX

1. Download the `.vsix` file from releases
2. In VSCode/VSCodium: `Extensions` → `...` → `Install from VSIX...`
3. Select the downloaded file

### From Open VSX (VSCodium)

```bash
code --install-extension js-beautify
```

## Configuration

All settings are under `jsbeautify.*` in your `settings.json`.

### Default Values (Matching Your Preferences)

```json
{
  "jsbeautify.indentSize": 1,
  "jsbeautify.indentChar": "\t",
  "jsbeautify.indentWithTabs": true,
  "jsbeautify.preserveNewlines": false,
  "jsbeautify.maxPreserveNewlines": -1,
  "jsbeautify.keepArrayIndentation": false,
  "jsbeautify.breakChainedMethods": false,
  "jsbeautify.wrapLineLength": 0,
  "jsbeautify.spaceBeforeConditional": true,
  "jsbeautify.unescapeStrings": false,
  "jsbeautify.jslintHappy": true,
  "jsbeautify.endWithNewline": false,
  "jsbeautify.indentInnerHtml": false,
  "jsbeautify.commaFirst": false,
  "jsbeautify.e4x": true,
  "jsbeautify.indentEmptyLines": false,
  "jsbeautify.indentScripts": "keep",
  "jsbeautify.wrapAttributes": "auto",
  "jsbeautify.language.html.braceStyle": "expand",
  "jsbeautify.language.css.braceStyle": "end-expand",
  "jsbeautify.language.js.braceStyle": "end-expand",
  "jsbeautify.enabledLanguages": [
    "javascript",
    "typescript",
    "css",
    "scss",
    "less",
    "html"
  ],
  "jsbeautify.formatOnSave": false
}
```

### Language-Specific Brace Styles

| Language | Default Brace Style |
|----------|--------------------|
| HTML | `expand` |
| CSS | `end-expand` |
| JavaScript | `end-expand` |

### Brace Style Options

- `collapse` - Braces on same line as statement
- `expand` - Braces on own line
- `end-expand` - Braces on own line, end brace on own line
- `none` - No brace formatting

## Usage

### Format Document

- **Command Palette**: `js-beautify: Format Document with js-beautify`
- **Keyboard**: `Ctrl+Shift+B` (Win/Linux) / `Cmd+Shift+B` (Mac)
- **Context Menu**: Right-click → `Format Document with js-beautify`

### Format Selection

- **Command Palette**: `js-beautify: Format Selection with js-beautify`
- **Context Menu**: Select text → Right-click → `Format Selection with js-beautify`

### Format on Save

Enable in settings:

```json
{
  "jsbeautify.formatOnSave": true,
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "claraverse.js-beautify"
}
```

## Development

### Build from Source

```bash
# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Package extension
npx vsce package

# Output: js-beautify-1.0.0.vsix
```

### Debug

1. Open folder in VSCode
2. Press `F5` to launch Extension Development Host
3. Open a JS/CSS/HTML file and format

## Security

- ✅ No `eval()` or dynamic code execution
- ✅ No external API calls
- ✅ Pinned dependency versions
- ✅ Workspace Trust API supported
- ✅ Minimal activation (only on supported languages)

## License

MIT - See [LICENSE](LICENSE)

## Credits

- [js-beautify](https://github.com/beautifier/js-beautify) by Einar Lielmanis and contributors
- Built for ClaraVerse - Privacy-first AI workspace

## Changelog

### 1.0.0

- Initial release
- JavaScript, CSS, HTML formatting
- Full document and selection formatting
- Configurable settings
- VSCode and VSCodium compatible
