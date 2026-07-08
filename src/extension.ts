import * as vscode from 'vscode';
import { JSBeautifier } from './formatters/JSBeautifier';
import { CSSBeautifier } from './formatters/CSSBeautifier';
import { HTMLBeautifier } from './formatters/HTMLBeautifier';
import { ConfigManager } from './config/ConfigManager';

let jsBeautifier: JSBeautifier;
let cssBeautifier: CSSBeautifier;
let htmlBeautifier: HTMLBeautifier;
let configManager: ConfigManager;

export function activate(context: vscode.ExtensionContext) {
    console.log('js-beautify extension is now active');

    // Initialize config manager
    configManager = new ConfigManager();

    // Initialize beautifiers
    jsBeautifier = new JSBeautifier(configManager);
    cssBeautifier = new CSSBeautifier(configManager);
    htmlBeautifier = new HTMLBeautifier(configManager);

    // Register formatters for each language
    const jsSelector: vscode.DocumentSelector = { scheme: 'file', language: 'javascript' };
    const tsSelector: vscode.DocumentSelector = { scheme: 'file', language: 'typescript' };
    const cssSelector: vscode.DocumentSelector = { scheme: 'file', language: 'css' };
    const scssSelector: vscode.DocumentSelector = { scheme: 'file', language: 'scss' };
    const lessSelector: vscode.DocumentSelector = { scheme: 'file', language: 'less' };
    const htmlSelector: vscode.DocumentSelector = { scheme: 'file', language: 'html' };

    // Register DocumentFormattingEditProviders
    context.subscriptions.push(
        vscode.languages.registerDocumentFormattingEditProvider(jsSelector, jsBeautifier),
        vscode.languages.registerDocumentFormattingEditProvider(tsSelector, jsBeautifier),
        vscode.languages.registerDocumentFormattingEditProvider(cssSelector, cssBeautifier),
        vscode.languages.registerDocumentFormattingEditProvider(scssSelector, cssBeautifier),
        vscode.languages.registerDocumentFormattingEditProvider(lessSelector, cssBeautifier),
        vscode.languages.registerDocumentFormattingEditProvider(htmlSelector, htmlBeautifier)
    );

    // Register DocumentRangeFormattingEditProviders (for selection formatting)
    context.subscriptions.push(
        vscode.languages.registerDocumentRangeFormattingEditProvider(jsSelector, jsBeautifier),
        vscode.languages.registerDocumentRangeFormattingEditProvider(tsSelector, jsBeautifier),
        vscode.languages.registerDocumentRangeFormattingEditProvider(cssSelector, cssBeautifier),
        vscode.languages.registerDocumentRangeFormattingEditProvider(scssSelector, cssBeautifier),
        vscode.languages.registerDocumentRangeFormattingEditProvider(lessSelector, cssBeautifier),
        vscode.languages.registerDocumentRangeFormattingEditProvider(htmlSelector, htmlBeautifier)
    );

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

export function deactivate() {
    console.log('js-beautify extension is now deactivated');
}
