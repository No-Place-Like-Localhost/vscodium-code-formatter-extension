import * as vscode from 'vscode';
import { ConfigManager } from '../config/ConfigManager';
export declare class HTMLBeautifier implements vscode.DocumentFormattingEditProvider, vscode.DocumentRangeFormattingEditProvider {
    private configManager;
    constructor(configManager: ConfigManager);
    provideDocumentFormattingEdits(document: vscode.TextDocument, _options: vscode.FormattingOptions, _token: vscode.CancellationToken): vscode.ProviderResult<vscode.TextEdit[]>;
    provideDocumentRangeFormattingEdits(document: vscode.TextDocument, range: vscode.Range, _options: vscode.FormattingOptions, _token: vscode.CancellationToken): vscode.ProviderResult<vscode.TextEdit[]>;
    private formatDocument;
}
//# sourceMappingURL=HTMLBeautifier.d.ts.map