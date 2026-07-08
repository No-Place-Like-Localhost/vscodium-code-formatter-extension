import * as vscode from 'vscode';
import * as html_beautify from 'js-beautify';
import { ConfigManager } from '../config/ConfigManager';

export class HTMLBeautifier implements vscode.DocumentFormattingEditProvider, vscode.DocumentRangeFormattingEditProvider {
    constructor(private configManager: ConfigManager) {}

    provideDocumentFormattingEdits(
        document: vscode.TextDocument,
        _options: vscode.FormattingOptions,
        _token: vscode.CancellationToken
    ): vscode.ProviderResult<vscode.TextEdit[]> {
        return this.formatDocument(document, false);
    }

    provideDocumentRangeFormattingEdits(
        document: vscode.TextDocument,
        range: vscode.Range,
        _options: vscode.FormattingOptions,
        _token: vscode.CancellationToken
    ): vscode.ProviderResult<vscode.TextEdit[]> {
        return this.formatDocument(document, true, range);
    }

    private formatDocument(
        document: vscode.TextDocument,
        _isRange: boolean = false,
        range?: vscode.Range
    ): vscode.ProviderResult<vscode.TextEdit[]> {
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
        const beautifyOptions: Partial<html_beautify.HTMLBeautifyOptions> = {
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
        } catch (error) {
            vscode.window.showErrorMessage(`js-beautify HTML error: ${error}`);
            return [];
        }
    }
}
