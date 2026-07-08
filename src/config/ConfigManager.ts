import * as vscode from 'vscode';

export interface BeautifyConfig {
    indent_size: number;
    indent_char: string;
    indent_with_tabs: boolean;
    preserve_newlines: boolean;
    max_preserve_newlines: number;
    keep_array_indentation: boolean;
    break_chained_methods: boolean;
    wrap_line_length: number;
    space_before_conditional: boolean;
    unescape_strings: boolean;
    jslint_happy: boolean;
    end_with_newline: boolean;
    indent_inner_html: boolean;
    comma_first: boolean;
    e4x: boolean;
    indent_empty_lines: boolean;
    indent_scripts: string;
    wrap_attributes: string;
    brace_style: string;
}

export class ConfigManager {
    private config: vscode.WorkspaceConfiguration;

    constructor() {
        this.config = vscode.workspace.getConfiguration('jsbeautify');
    }

    reload(): void {
        this.config = vscode.workspace.getConfiguration('jsbeautify');
    }

    getHTMLConfig(): BeautifyConfig {
        return this.getBaseConfig('html');
    }

    getCSSConfig(): BeautifyConfig {
        return this.getBaseConfig('css');
    }

    getJSConfig(): BeautifyConfig {
        return this.getBaseConfig('js');
    }

    private getBaseConfig(language: 'html' | 'css' | 'js'): BeautifyConfig {
        const braceStyleMap: Record<string, string> = {
            html: this.config.get<string>('language.html.braceStyle', 'expand'),
            css: this.config.get<string>('language.css.braceStyle', 'end-expand'),
            js: this.config.get<string>('language.js.braceStyle', 'end-expand')
        };

        const indentScriptsMap: Record<string, string> = {
            html: 'keep',
            css: 'keep',
            js: language === 'js' ? 'normal' : 'keep'
        };

        return {
            indent_size: this.config.get<number>('indentSize', 1),
            indent_char: this.config.get<string>('indentChar', '\t'),
            indent_with_tabs: this.config.get<boolean>('indentWithTabs', true),
            preserve_newlines: this.config.get<boolean>('preserveNewlines', false),
            max_preserve_newlines: this.config.get<number>('maxPreserveNewlines', -1),
            keep_array_indentation: this.config.get<boolean>('keepArrayIndentation', false),
            break_chained_methods: this.config.get<boolean>('breakChainedMethods', false),
            wrap_line_length: this.config.get<number>('wrapLineLength', 0),
            space_before_conditional: this.config.get<boolean>('spaceBeforeConditional', true),
            unescape_strings: this.config.get<boolean>('unescapeStrings', false),
            jslint_happy: this.config.get<boolean>('jslintHappy', true),
            end_with_newline: this.config.get<boolean>('endWithNewline', false),
            indent_inner_html: this.config.get<boolean>('indentInnerHtml', false),
            comma_first: this.config.get<boolean>('commaFirst', false),
            e4x: this.config.get<boolean>('e4x', true),
            indent_empty_lines: this.config.get<boolean>('indentEmptyLines', false),
            indent_scripts: this.config.get<string>('indentScripts', indentScriptsMap[language]),
            wrap_attributes: this.config.get<string>('wrapAttributes', 'auto'),
            brace_style: braceStyleMap[language]
        };
    }

    isEnabled(language: string): boolean {
        const enabledLanguages = this.config.get<string[]>('enabledLanguages', [
            'javascript', 'typescript', 'css', 'scss', 'less', 'html'
        ]);
        return enabledLanguages.includes(language);
    }
}
