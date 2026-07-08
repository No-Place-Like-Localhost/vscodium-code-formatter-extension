import * as vscode from 'vscode';
import { ConfigManager } from '../config/ConfigManager';
export declare class JSBeautifier implements vscode.DocumentFormattingEditProvider, vscode.DocumentRangeFormattingEditProvider {
    private configManager;
    constructor(configManager: ConfigManager);
    provideDocumentFormattingEdits(document: vscode.TextDocument, _options: vscode.FormattingOptions, _token: vscode.CancellationToken): vscode.ProviderResult<vscode.TextEdit[]>;
    provideDocumentRangeFormattingEdits(document: vscode.TextDocument, range: vscode.Range, _options: vscode.FormattingOptions, _token: vscode.CancellationToken): vscode.ProviderResult<vscode.TextEdit[]>;
    private formatDocument;
}
//# sourceMappingURL=JSBeautifier.d.ts.map