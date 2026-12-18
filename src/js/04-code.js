(() => {
  const KEYWORDS = new Set(['and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield']);
  const CONSTS = new Set(['True', 'False', 'None']);
  const escapeHtml = window.Deck.escapeHtml;
  const isDigit = (c) => c >= '0' && c <= '9';
  const isWord = (c) => (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c === '_' || isDigit(c);

  function highlight(source) {
    let html = '';
    let i = 0;
    while (i < source.length) {
      const ch = source[i];
      if (ch === '#') {
        let end = source.indexOf('\n', i);
        if (end === -1) end = source.length;
        html += '<span class="tok-com">' + escapeHtml(source.slice(i, end)) + '</span>';
        i = end;
        continue;
      }
      if (ch === '"' || ch === "'") {
        const quote = source.slice(i, i + 3) === ch + ch + ch ? ch + ch + ch : ch;
        let end = i + quote.length;
        while (end < source.length) {
          if (source[end] === '\\') { end += 2; continue; }
          if (source.slice(end, end + quote.length) === quote) { end += quote.length; break; }
          end += 1;
        }
        html += '<span class="tok-str">' + escapeHtml(source.slice(i, end)) + '</span>';
        i = end;
        continue;
      }
      if (isDigit(ch)) {
        let end = i;
        while (end < source.length && (isDigit(source[end]) || source[end] === '.')) end += 1;
        html += '<span class="tok-num">' + escapeHtml(source.slice(i, end)) + '</span>';
        i = end;
        continue;
      }
      if (isWord(ch)) {
        let end = i;
        while (end < source.length && isWord(source[end])) end += 1;
        const word = source.slice(i, end);
        let next = end;
        while (next < source.length && source[next] === ' ') next += 1;
        let tokenClass = '';
        if (KEYWORDS.has(word)) tokenClass = 'tok-kw';
        else if (CONSTS.has(word)) tokenClass = 'tok-const';
        else if (source[next] === '(') tokenClass = 'tok-call';
        html += tokenClass ? '<span class="' + tokenClass + '">' + escapeHtml(word) + '</span>' : escapeHtml(word);
        i = end;
        continue;
      }
      html += escapeHtml(ch);
      i += 1;
    }
    return html;
  }

  /* Python blocks: the code-line spans inside a .code[data-lang="python"] block,
     any element carrying data-lang="python" itself (the intro script preview),
     and the .iface-code preview. Other iface figures stay images, and the
     pseudo-code .codebox lines are not Python so they are never selected.
     Every slice goes through escapeHtml before a span is opened, so the source
     text can never inject markup. */
  document.querySelectorAll('.code[data-lang="python"] .code-text, [data-lang="python"]:not(.code), .iface-code').forEach((element) => {
    element.innerHTML = highlight(element.textContent);
  });

  function highlightData(source) {
    let html = '';
    let i = 0;
    while (i < source.length) {
      const ch = source[i];
      if (ch === '"' || ch === "'") {
        let end = i + 1;
        while (end < source.length) {
          if (source[end] === '\\') { end += 2; continue; }
          if (source[end] === ch) { end += 1; break; }
          end += 1;
        }
        const text = source.slice(i, end);
        let next = end;
        while (next < source.length && source[next] === ' ') next += 1;
        html += '<span class="' + (source[next] === ':' ? 'tok-kw' : 'tok-str') + '">' + escapeHtml(text) + '</span>';
        i = end;
        continue;
      }
      if (isDigit(ch) || (ch === '-' && isDigit(source[i + 1] || ''))) {
        let end = i + 1;
        while (end < source.length && (isDigit(source[end]) || source[end] === '.')) end += 1;
        html += '<span class="tok-num">' + escapeHtml(source.slice(i, end)) + '</span>';
        i = end;
        continue;
      }
      if (isWord(ch)) {
        let end = i;
        while (end < source.length && isWord(source[end])) end += 1;
        const word = source.slice(i, end);
        const literal = ['true', 'false', 'null', 'True', 'False', 'None'].indexOf(word) !== -1;
        html += literal ? '<span class="tok-const">' + escapeHtml(word) + '</span>' : escapeHtml(word);
        i = end;
        continue;
      }
      if ('{}[]:,'.indexOf(ch) !== -1) {
        html += '<span class="tok-com">' + escapeHtml(ch) + '</span>';
        i += 1;
        continue;
      }
      html += escapeHtml(ch);
      i += 1;
    }
    return html;
  }

  document.querySelectorAll('[data-lang="data"]').forEach((element) => {
    element.innerHTML = highlightData(element.textContent);
  });
})();
