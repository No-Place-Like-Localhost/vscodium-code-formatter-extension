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
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const JSBeautifier_1 = require("./formatters/JSBeautifier");
const CSSBeautifier_1 = require("./formatters/CSSBeautifier");
const HTMLBeautifier_1 = require("./formatters/HTMLBeautifier");
const ConfigManager_1 = require("./config/ConfigManager");
let jsBeautifier;
let cssBeautifier;
let htmlBeautifier;
let configManager;
function activate(context) {
    console.log('js-beautify extension is now active');
    // Initialize config manager
    configManager = new ConfigManager_1.ConfigManager();
    // Initialize beautifiers
    jsBeautifier = new JSBeautifier_1.JSBeautifier(configManager);
    cssBeautifier = new CSSBeautifier_1.CSSBeautifier(configManager);
    htmlBeautifier = new HTMLBeautifier_1.HTMLBeautifier(configManager);
    // Register formatters for each language
    const jsSelector = { scheme: 'file', language: 'javascript' };
    const tsSelector = { scheme: 'file', language: 'typescript' };
    const cssSelector = { scheme: 'file', language: 'css' };
    const scssSelector = { scheme: 'file', language: 'scss' };
    const lessSelector = { scheme: 'file', language: 'less' };
    const htmlSelector = { scheme: 'file', language: 'html' };
    // Register DocumentFormattingEditProviders
    context.subscriptions.push(vscode.languages.registerDocumentFormattingEditProvider(jsSelector, jsBeautifier), vscode.languages.registerDocumentFormattingEditProvider(tsSelector, jsBeautifier), vscode.languages.registerDocumentFormattingEditProvider(cssSelector, cssBeautifier), vscode.languages.registerDocumentFormattingEditProvider(scssSelector, cssBeautifier), vscode.languages.registerDocumentFormattingEditProvider(lessSelector, cssBeautifier), vscode.languages.registerDocumentFormattingEditProvider(htmlSelector, htmlBeautifier));
    // Register DocumentRangeFormattingEditProviders (for selection formatting)
    context.subscriptions.push(vscode.languages.registerDocumentRangeFormattingEditProvider(jsSelector, jsBeautifier), vscode.languages.registerDocumentRangeFormattingEditProvider(tsSelector, jsBeautifier), vscode.languages.registerDocumentRangeFormattingEditProvider(cssSelector, cssBeautifier), vscode.languages.registerDocumentRangeFormattingEditProvider(scssSelector, cssBeautifier), vscode.languages.registerDocumentRangeFormattingEditProvider(lessSelector, cssBeautifier), vscode.languages.registerDocumentRangeFormattingEditProvider(htmlSelector, htmlBeautifier));
    // Register commands
    const formatDocCmd = vscode.commands.registerCommand('jsbeautify.formatDocument', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showWarningMessage('No active editor');
            return;
        }
        await vscode.commands.executeCommand('editor.action.formatDocument');
    });
    const formatSelCmd = vscode.commands.registerCommand('jsbeautify.formatSelection', async () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor || !editor.selection) {
            vscode.window.showWarningMessage('No selection');
            return;
        }
        await vscode.commands.executeCommand('editor.action.formatSelection');
    });
    context.subscriptions.push(formatDocCmd, formatSelCmd);
    // Handle configuration changes
    const configChangeDisposable = vscode.workspace.onDidChangeConfiguration(e => {
        if (e.affectsConfiguration('jsbeautify')) {
            configManager.reload();
            vscode.window.showInformationMessage('js-beautify configuration updated');
        }
    });
    context.subscriptions.push(configChangeDisposable);
}
function deactivate() {
    console.log('js-beautify extension is now deactivated');
}
//# sourceMappingURL=extension.js.map