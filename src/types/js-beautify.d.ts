declare module 'js-beautify' {
    export interface JSBeautifyOptions {
        indent_size?: number;
        indent_char?: string;
        indent_with_tabs?: boolean;
        preserve_newlines?: boolean;
        max_preserve_newlines?: number;
        keep_array_indentation?: boolean;
        break_chained_methods?: boolean;
        wrap_line_length?: number;
        space_before_conditional?: boolean;
        unescape_strings?: boolean;
        jslint_happy?: boolean;
        end_with_newline?: boolean;
        comma_first?: boolean;
        e4x?: boolean;
        indent_empty_lines?: boolean;
        indent_scripts?: string;
        wrap_attributes?: string;
        brace_style?: string;
    }

    export interface CSSBeautifyOptions {
        indent_size?: number;
        indent_char?: string;
        indent_with_tabs?: boolean;
        preserve_newlines?: boolean;
        max_preserve_newlines?: number;
        keep_array_indentation?: boolean;
        break_chained_methods?: boolean;
        wrap_line_length?: number;
        space_before_conditional?: boolean;
        unescape_strings?: boolean;
        jslint_happy?: boolean;
        end_with_newline?: boolean;
        indent_empty_lines?: boolean;
        brace_style?: string;
    }

    export interface HTMLBeautifyOptions {
        indent_size?: number;
        indent_char?: string;
        indent_with_tabs?: boolean;
        preserve_newlines?: boolean;
        max_preserve_newlines?: number;
        keep_array_indentation?: boolean;
        break_chained_methods?: boolean;
        wrap_line_length?: number;
        space_before_conditional?: boolean;
        unescape_strings?: boolean;
        jslint_happy?: boolean;
        end_with_newline?: boolean;
        indent_inner_html?: boolean;
        comma_first?: boolean;
        e4x?: boolean;
        indent_empty_lines?: boolean;
        indent_scripts?: string;
        wrap_attributes?: string;
        brace_style?: string;
    }

    export function js(code: string, options?: Partial<JSBeautifyOptions>): string;
    export function css(code: string, options?: Partial<CSSBeautifyOptions>): string;
    export function html(code: string, options?: Partial<HTMLBeautifyOptions>): string;
}
