type TokenType = 'keyword' | 'string' | 'comment' | 'function' | 'number' | 'operator' | 'variable' | 'tag' | 'plain';

interface Token {
  type: TokenType;
  value: string;
}

const TOKEN_COLORS: Record<TokenType, string> = {
  keyword: 'var(--color-syntax-keyword)',
  string: 'var(--color-syntax-string)',
  comment: 'var(--color-syntax-comment)',
  function: 'var(--color-syntax-function)',
  number: 'var(--color-syntax-number)',
  operator: 'var(--color-syntax-operator)',
  variable: 'var(--color-syntax-variable)',
  tag: 'var(--color-syntax-tag)',
  plain: 'inherit',
};

const JS_KEYWORDS = ['const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue', 'new', 'this', 'class', 'extends', 'import', 'export', 'default', 'from', 'async', 'await', 'try', 'catch', 'finally', 'throw', 'typeof', 'instanceof', 'in', 'of', 'true', 'false', 'null', 'undefined', 'void', 'delete', 'yield', 'static', 'get', 'set', 'super', 'constructor'];

const PYTHON_KEYWORDS = ['def', 'class', 'return', 'if', 'elif', 'else', 'for', 'while', 'break', 'continue', 'import', 'from', 'as', 'try', 'except', 'finally', 'raise', 'with', 'yield', 'lambda', 'pass', 'True', 'False', 'None', 'and', 'or', 'not', 'in', 'is', 'global', 'nonlocal', 'assert', 'del', 'async', 'await', 'self'];

const CSS_KEYWORDS = ['display', 'position', 'background', 'color', 'border', 'margin', 'padding', 'width', 'height', 'font', 'text', 'flex', 'grid', 'align', 'justify', 'overflow', 'transition', 'transform', 'animation', 'opacity', 'z-index', 'box-shadow', 'border-radius', 'backdrop-filter', 'gap', 'content', 'cursor', 'outline', 'resize', 'visibility', 'max-width', 'min-width', 'max-height', 'min-height', 'top', 'right', 'bottom', 'left', 'float', 'clear', 'none', 'auto', 'inherit', 'initial', 'unset'];

const SQL_KEYWORDS = ['SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT', 'RIGHT', 'INNER', 'OUTER', 'ON', 'AND', 'OR', 'NOT', 'IN', 'EXISTS', 'BETWEEN', 'LIKE', 'ORDER', 'BY', 'GROUP', 'HAVING', 'LIMIT', 'OFFSET', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE', 'TABLE', 'ALTER', 'DROP', 'INDEX', 'AS', 'DISTINCT', 'COUNT', 'SUM', 'AVG', 'MAX', 'MIN', 'ROUND', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'NULL', 'TRUE', 'FALSE', 'ASC', 'DESC', 'UNION', 'ALL', 'WITH', 'OVER', 'PARTITION', 'ROW_NUMBER', 'RANK', 'DENSE_RANK', 'LAG', 'LEAD', 'FIRST_VALUE', 'LAST_VALUE'];

const SHELL_KEYWORDS = ['if', 'then', 'else', 'elif', 'fi', 'for', 'while', 'do', 'done', 'case', 'esac', 'function', 'return', 'exit', 'echo', 'printf', 'read', 'local', 'export', 'source', 'set', 'unset', 'shift', 'trap', 'exec', 'eval', 'true', 'false', 'in'];

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getKeywords(language: string): string[] {
  switch (language) {
    case 'javascript': return JS_KEYWORDS;
    case 'python': return PYTHON_KEYWORDS;
    case 'css': return CSS_KEYWORDS;
    case 'sql': return SQL_KEYWORDS;
    case 'shell': return SHELL_KEYWORDS;
    default: return JS_KEYWORDS;
  }
}

export function highlightCode(code: string, language: string): string {
  const keywords = getKeywords(language);
  const lines = code.split('\n');

  return lines.map((line) => {
    let result = '';
    let i = 0;
    const len = line.length;

    while (i < len) {
      // Comments
      if (language === 'python' || language === 'shell') {
        if (line[i] === '#') {
          result += `<span style="color:${TOKEN_COLORS.comment};font-style:italic">${escapeHtml(line.slice(i))}</span>`;
          i = len;
          continue;
        }
      }
      if (language === 'javascript' || language === 'css') {
        if (line[i] === '/' && line[i + 1] === '/') {
          result += `<span style="color:${TOKEN_COLORS.comment};font-style:italic">${escapeHtml(line.slice(i))}</span>`;
          i = len;
          continue;
        }
        if (line[i] === '/' && line[i + 1] === '*') {
          const endIdx = line.indexOf('*/', i + 2);
          const end = endIdx === -1 ? len : endIdx + 2;
          result += `<span style="color:${TOKEN_COLORS.comment};font-style:italic">${escapeHtml(line.slice(i, end))}</span>`;
          i = end;
          continue;
        }
      }
      if (language === 'sql') {
        if (line[i] === '-' && line[i + 1] === '-') {
          result += `<span style="color:${TOKEN_COLORS.comment};font-style:italic">${escapeHtml(line.slice(i))}</span>`;
          i = len;
          continue;
        }
      }

      // Strings
      if (line[i] === '"' || line[i] === "'" || line[i] === '`') {
        const quote = line[i];
        let j = i + 1;
        while (j < len && (line[j] !== quote || line[j - 1] === '\\')) {
          j++;
        }
        j = Math.min(j + 1, len);
        result += `<span style="color:${TOKEN_COLORS.string}">${escapeHtml(line.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      // Numbers
      if (/[0-9]/.test(line[i]) && (i === 0 || /[\s,([{=+\-*/<>!&|:;]/.test(line[i - 1]))) {
        let j = i;
        while (j < len && /[0-9.xXa-fA-F_]/.test(line[j])) j++;
        result += `<span style="color:${TOKEN_COLORS.number}">${escapeHtml(line.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      // CSS selectors and properties
      if (language === 'css') {
        if (line[i] === '.' && /[a-zA-Z_-]/.test(line[i + 1] || '')) {
          let j = i + 1;
          while (j < len && /[a-zA-Z0-9_-]/.test(line[j])) j++;
          result += `<span style="color:${TOKEN_COLORS.tag}">${escapeHtml(line.slice(i, j))}</span>`;
          i = j;
          continue;
        }
        if (line[i] === ':' && line[i + 1] === ':') {
          let j = i + 2;
          while (j < len && /[a-zA-Z-]/.test(line[j])) j++;
          result += `<span style="color:${TOKEN_COLORS.keyword}">${escapeHtml(line.slice(i, j))}</span>`;
          i = j;
          continue;
        }
      }

      // Shell variables
      if (language === 'shell' && line[i] === '$') {
        let j = i + 1;
        if (line[j] === '{') {
          const end = line.indexOf('}', j);
          j = end === -1 ? len : end + 1;
        } else if (line[j] === '(') {
          const end = line.indexOf(')', j);
          j = end === -1 ? len : end + 1;
        } else {
          while (j < len && /[a-zA-Z0-9_]/.test(line[j])) j++;
        }
        result += `<span style="color:${TOKEN_COLORS.variable}">${escapeHtml(line.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      // Python decorators
      if (language === 'python' && line[i] === '@') {
        let j = i + 1;
        while (j < len && /[a-zA-Z0-9_.]/.test(line[j])) j++;
        result += `<span style="color:${TOKEN_COLORS.function}">${escapeHtml(line.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      // Words (keywords, functions, identifiers)
      if (/[a-zA-Z_]/.test(line[i])) {
        let j = i;
        while (j < len && /[a-zA-Z0-9_]/.test(line[j])) j++;
        const word = line.slice(i, j);
        const isKeyword = language === 'sql'
          ? keywords.includes(word.toUpperCase())
          : keywords.includes(word);

        if (isKeyword) {
          result += `<span style="color:${TOKEN_COLORS.keyword};font-weight:500">${escapeHtml(word)}</span>`;
        } else if (j < len && line[j] === '(') {
          result += `<span style="color:${TOKEN_COLORS.function}">${escapeHtml(word)}</span>`;
        } else {
          result += escapeHtml(word);
        }
        i = j;
        continue;
      }

      // Operators
      if (/[=+\-*/<>!&|^~%?:]/.test(line[i])) {
        let j = i;
        while (j < len && /[=+\-*/<>!&|^~%?:]/.test(line[j])) j++;
        result += `<span style="color:${TOKEN_COLORS.operator}">${escapeHtml(line.slice(i, j))}</span>`;
        i = j;
        continue;
      }

      // Everything else
      result += escapeHtml(line[i]);
      i++;
    }

    return result;
  }).join('\n');
}
