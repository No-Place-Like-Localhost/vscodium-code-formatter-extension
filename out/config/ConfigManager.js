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
exports.ConfigManager = void 0;
const vscode = __importStar(require("vscode"));
class ConfigManager {
    constructor() {
        this.config = vscode.workspace.getConfiguration('jsbeautify');
    }
    reload() {
        this.config = vscode.workspace.getConfiguration('jsbeautify');
    }
    getHTMLConfig() {
        return this.getBaseConfig('html');
    }
    getCSSConfig() {
        return this.getBaseConfig('css');
    }
    getJSConfig() {
        return this.getBaseConfig('js');
    }
    getBaseConfig(language) {
        const braceStyleMap = {
            html: this.config.get('language.html.braceStyle', 'expand'),
            css: this.config.get('language.css.braceStyle', 'end-expand'),
            js: this.config.get('language.js.braceStyle', 'end-expand')
        };
        const indentScriptsMap = {
            html: 'keep',
            css: 'keep',
            js: language === 'js' ? 'normal' : 'keep'
        };
        return {
            indent_size: this.config.get('indentSize', 1),
            indent_char: this.config.get('indentChar', '\t'),
            indent_with_tabs: this.config.get('indentWithTabs', true),
            preserve_newlines: this.config.get('preserveNewlines', false),
            max_preserve_newlines: this.config.get('maxPreserveNewlines', -1),
            keep_array_indentation: this.config.get('keepArrayIndentation', false),
            break_chained_methods: this.config.get('breakChainedMethods', false),
            wrap_line_length: this.config.get('wrapLineLength', 0),
            space_before_conditional: this.config.get('spaceBeforeConditional', true),
            unescape_strings: this.config.get('unescapeStrings', false),
            jslint_happy: this.config.get('jslintHappy', true),
            end_with_newline: this.config.get('endWithNewline', false),
            indent_inner_html: this.config.get('indentInnerHtml', false),
            comma_first: this.config.get('commaFirst', false),
            e4x: this.config.get('e4x', true),
            indent_empty_lines: this.config.get('indentEmptyLines', false),
            indent_scripts: this.config.get('indentScripts', indentScriptsMap[language]),
            wrap_attributes: this.config.get('wrapAttributes', 'auto'),
            brace_style: braceStyleMap[language]
        };
    }
    isEnabled(language) {
        const enabledLanguages = this.config.get('enabledLanguages', [
            'javascript', 'typescript', 'css', 'scss', 'less', 'html'
        ]);
        return enabledLanguages.includes(language);
    }
}
exports.ConfigManager = ConfigManager;
//# sourceMappingURL=ConfigManager.js.map