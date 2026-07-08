"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.HTMLBeautifier = void 0;
const vscode = __importStar(require("vscode"));
const html_beautify = __importStar(require("js-beautify"));
class HTMLBeautifier {
    constructor(configManager) {
        this.configManager = configManager;
    }
    provideDocumentFormattingEdits(document, _options, _token) {
        return this.formatDocument(document, false);
    }
    provideDocumentRangeFormattingEdits(document, range, _options, _token) {
        return this.formatDocument(document, true, range);
    }
    formatDocument(document, _isRange = false, range) {
        // Check if language is enabled
        if (!this.configManager.isEnabled(document.languageId)) {
            return [];
        }
        // Get the text to format
        const textRange = range ?? document.validateRange(new vscode.Range(0, 0, document.lineCount, 0));
        const text = document.getText(textRange);
        // Get configuration
        const config = this.configManager.getHTMLConfig();
        // Build js-beautify options
        const beautifyOptions = {
            indent_size: config.indent_size,
            indent_char: config.indent_char,
            indent_with_tabs: config.indent_with_tabs,
            preserve_newlines: config.preserve_newlines,
            max_preserve_newlines: config.max_preserve_newlines,
            keep_array_indentation: config.keep_array_indentation,
            break_chained_methods: config.break_chained_methods,
            wrap_line_length: config.wrap_line_length,
            space_before_conditional: config.space_before_conditional,
            unescape_strings: config.unescape_strings,
            jslint_happy: config.jslint_happy,
            end_with_newline: config.end_with_newline,
            indent_inner_html: config.indent_inner_html,
            comma_first: config.comma_first,
            e4x: config.e4x,
            indent_empty_lines: config.indent_empty_lines,
            indent_scripts: config.indent_scripts,
            wrap_attributes: config.wrap_attributes,
            brace_style: config.brace_style
        };
        try {
            // Format the code
            const formatted = html_beautify.html(text, beautifyOptions);
            // Return text edit
            return [vscode.TextEdit.replace(textRange, formatted)];
        }
        catch (error) {
            vscode.window.showErrorMessage(`js-beautify HTML error: ${error}`);
            return [];
        }
    }
}
exports.HTMLBeautifier = HTMLBeautifier;
//# sourceMappingURL=HTMLBeautifier.js.map