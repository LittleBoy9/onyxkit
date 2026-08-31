import { useState } from 'react';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

type TokenType =
  | 'comment'
  | 'string'
  | 'jsxTag'
  | 'jsxClosingTag'
  | 'keyword'
  | 'number'
  | 'attribute'
  | 'operator'
  | 'punctuation'
  | 'plain';

interface Token {
  type: TokenType;
  value: string;
}

const keywords = new Set([
  'const', 'let', 'var', 'function', 'return', 'import', 'from', 'export',
  'default', 'if', 'else', 'for', 'while', 'class', 'interface', 'type',
  'extends', 'implements', 'new', 'this', 'typeof', 'void', 'null',
  'undefined', 'true', 'false', 'async', 'await', 'as', 'in', 'of',
  'switch', 'case', 'break', 'continue', 'try', 'catch', 'finally',
  'throw', 'yield', 'delete', 'instanceof', 'typeof',
]);

const operators = new Set([
  '=>', '===', '!==', '==', '!=', '<=', '>=', '<', '>', '&&', '||',
  '++', '--', '+=', '-=', '*=', '/=', '%=', '...', '?', ':',
  '=', '+', '-', '*', '/', '%', '!', '&', '|', '^', '~',
]);

function tokenize(code: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < code.length) {
    const ch = code[i];
    const rest = code.slice(i);

    // Line comment
    if (ch === '/' && code[i + 1] === '/') {
      const end = code.indexOf('\n', i);
      tokens.push({ type: 'comment', value: code.slice(i, end === -1 ? code.length : end) });
      i = end === -1 ? code.length : end;
      continue;
    }

    // Block comment
    if (ch === '/' && code[i + 1] === '*') {
      const end = code.indexOf('*/', i + 2);
      tokens.push({ type: 'comment', value: code.slice(i, end === -1 ? code.length : end + 2) });
      i = end === -1 ? code.length : end + 2;
      continue;
    }

    // JSX expression start
    if (ch === '{' && !rest.match(/^{\s*\/\//)) {
      // Check if this looks like JSX interpolation or object
      const nextNonSpace = rest.slice(1).match(/^\s*(\S)/);
      if (nextNonSpace && /[a-zA-Z_"'\d{[(!-]/.test(nextNonSpace[1])) {
        tokens.push({ type: 'operator', value: '{' });
        i++;
        continue;
      }
    }

    // String (double quote)
    if (ch === '"') {
      let j = i + 1;
      while (j < code.length && code[j] !== '"') {
        if (code[j] === '\\') j++;
        j++;
      }
      tokens.push({ type: 'string', value: code.slice(i, j + 1) });
      i = j + 1;
      continue;
    }

    // String (single quote)
    if (ch === "'") {
      let j = i + 1;
      while (j < code.length && code[j] !== "'") {
        if (code[j] === '\\') j++;
        j++;
      }
      tokens.push({ type: 'string', value: code.slice(i, j + 1) });
      i = j + 1;
      continue;
    }

    // JSX Tag (opening)
    const jsxOpenMatch = rest.match(/^<[A-Z][a-zA-Z0-9]*/);
    if (jsxOpenMatch) {
      tokens.push({ type: 'jsxTag', value: jsxOpenMatch[0] });
      i += jsxOpenMatch[0].length;
      continue;
    }

    // JSX Tag (closing)
    const jsxCloseMatch = rest.match(/^<\/[A-Z][a-zA-Z0-9]*/);
    if (jsxCloseMatch) {
      tokens.push({ type: 'jsxClosingTag', value: jsxCloseMatch[0] });
      i += jsxCloseMatch[0].length;
      continue;
    }

    // JSX Tag (lowercase html tags)
    const htmlTagMatch = rest.match(/^<[a-z][a-zA-Z0-9]*/);
    if (htmlTagMatch) {
      tokens.push({ type: 'jsxTag', value: htmlTagMatch[0] });
      i += htmlTagMatch[0].length;
      continue;
    }

    // JSX Closing (lowercase)
    const htmlCloseMatch = rest.match(/^<\/[a-z][a-zA-Z0-9]*/);
    if (htmlCloseMatch) {
      tokens.push({ type: 'jsxClosingTag', value: htmlCloseMatch[0] });
      i += htmlCloseMatch[0].length;
      continue;
    }

    // Word / identifier
    if (/[a-zA-Z_]/.test(ch)) {
      const match = rest.match(/^[a-zA-Z_$][a-zA-Z0-9_$]*/);
      if (match) {
        const word = match[0];
        if (keywords.has(word)) {
          tokens.push({ type: 'keyword', value: word });
        } else {
          tokens.push({ type: 'plain', value: word });
        }
        i += word.length;
        continue;
      }
    }

    // Number
    if (/\d/.test(ch)) {
      const match = rest.match(/^\d+(\.\d+)?/);
      if (match) {
        tokens.push({ type: 'number', value: match[0] });
        i += match[0].length;
        continue;
      }
    }

    // Attribute after word
    if (ch === '=' && tokens.length > 0) {
      const prev = tokens[tokens.length - 1];
      if (prev.type === 'plain') {
        prev.type = 'attribute';
      }
    }

    // Operators (check longer ones first)
    const opMatch = rest.match(/^(=>|===|!==|==|!=|<=|>=|\+\+|--|\*\*|\.{3}|&&|\|\||\+=|-=|\*=|\/=|%=)/);
    if (opMatch) {
      tokens.push({ type: 'operator', value: opMatch[0] });
      i += opMatch[0].length;
      continue;
    }

    if (operators.has(ch)) {
      tokens.push({ type: 'operator', value: ch });
      i++;
      continue;
    }

    // Punctuation
    if (/[;,.()[\]{}<>/]/.test(ch)) {
      tokens.push({ type: 'punctuation', value: ch });
      i++;
      continue;
    }

    // Whitespace / other
    const wsMatch = rest.match(/^\s+/);
    if (wsMatch) {
      tokens.push({ type: 'plain', value: wsMatch[0] });
      i += wsMatch[0].length;
      continue;
    }

    // Fallback
    tokens.push({ type: 'plain', value: ch });
    i++;
  }

  return tokens;
}

const tokenColors: Record<TokenType, string> = {
  comment: 'text-onyx-text-muted/40 italic',
  string: 'text-emerald-400',
  jsxTag: 'text-sky-400',
  jsxClosingTag: 'text-sky-400',
  keyword: 'text-rose-300',
  number: 'text-orange-300',
  attribute: 'text-sky-300',
  operator: 'text-onyx-text-secondary',
  punctuation: 'text-onyx-text-muted',
  plain: 'text-onyx-text-secondary',
};

/** Syntax-highlighted code body. Exported so the props playground renders
    snippets with exactly the same tokenizer and palette as the examples. */
export function HighlightedCode({ code, wrap = false }: { code: string; wrap?: boolean }) {
  const lines = code.split('\n');

  return (
    <pre
      className={`text-[13px] font-mono p-4 leading-[1.7] ${
        wrap ? 'overflow-x-hidden' : 'overflow-x-auto'
      }`}
    >
      {/* `table` is required here: the rows below use table-row/table-cell, and
          without a table parent they collapse onto a single line. */}
      <code className="table w-full">
        {lines.map((line, lineIdx) => {
          const tokens = tokenize(line);
          return (
            <div key={lineIdx} className="table-row">
              <span className="table-cell select-none text-right pr-4 text-onyx-text-muted/30 text-[12px]">
                {lineIdx + 1}
              </span>
              <span className={`table-cell ${wrap ? 'whitespace-pre-wrap break-words' : 'whitespace-pre'}`}>
                {tokens.map((token, tokenIdx) => (
                  <span key={tokenIdx} className={tokenColors[token.type]}>
                    {token.value}
                  </span>
                ))}
              </span>
            </div>
          );
        })}
      </code>
    </pre>
  );
}

export function CodeBlock({ code, filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border border-onyx-border bg-onyx-surface overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-onyx-border-subtle bg-onyx-surface/10">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400/20" />
          </div>
          {filename && (
            <span className="text-[11px] text-onyx-text-muted font-mono">{filename}</span>
          )}
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] text-onyx-text-muted hover:bg-white/[0.05] hover:text-onyx-text-secondary transition-colors"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <svg width="13" height="13" viewBox="0 0 15 15" fill="none" className="text-emerald-400">
                <path d="M11.4669 3.72684C11.7558 3.91574 11.8362 4.30308 11.6474 4.59198L7.39239 11.1873C7.30557 11.3262 7.16586 11.4232 7.00571 11.4559C6.84556 11.4886 6.67938 11.4537 6.54736 11.3604L3.32389 9.18943C3.04737 8.99842 2.9744 8.62204 3.16541 8.34552C3.35642 8.069 3.7328 7.99603 4.00932 8.18704L6.77667 10.0559L10.6619 3.96342C10.8508 3.67452 11.2381 3.59415 11.527 3.78305C11.5408 3.79186 11.5542 3.80118 11.567 3.81099L11.4669 3.72684Z" fill="currentColor" />
              </svg>
              Copied
            </>
          ) : (
            <>
              <svg width="13" height="13" viewBox="0 0 15 15" fill="none">
                <path d="M1 9.50006C1 10.3285 1.67157 11.0001 2.5 11.0001H4L4 10.0001H2.5C2.22386 10.0001 2 9.7762 2 9.50006L2 2.50006C2 2.22392 2.22386 2.00006 2.5 2.00006L9.5 2.00006C9.77614 2.00006 10 2.22392 10 2.50006V4.00002H5.5C4.67157 4.00002 4 4.67159 4 5.50002V12.5C4 13.3284 4.67157 14 5.5 14H12.5C13.3284 14 14 13.3284 14 12.5V5.50002C14 4.67159 13.3284 4.00002 12.5 4.00002H11V2.50006C11 1.67163 10.3284 1.00006 9.5 1.00006H2.5C1.67157 1.00006 1 1.67163 1 2.50006V9.50006ZM5 5.50002C5 5.22388 5.22386 5.00002 5.5 5.00002H12.5C12.7761 5.00002 13 5.22388 13 5.50002V12.5C13 12.7762 12.7761 13 12.5 13H5.5C5.22386 13 5 12.7762 5 12.5V5.50002Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
              </svg>
              Copy
            </>
          )}
        </button>
      </div>

      {/* Code with line numbers */}
      <HighlightedCode code={code} />
    </div>
  );
}
