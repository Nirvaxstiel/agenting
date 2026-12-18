/* Python syntax highlighting for .code-text elements. Runs once at boot. */
(() => {
  const KEYWORDS = new Set(['and', 'as', 'assert', 'async', 'await', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield']);
  const CONSTS = new Set(['True', 'False', 'None']);
  /* One escape helper for the app: the deck engine owns it. */
  const esc = window.Deck.escapeHtml;
  const isDigit = (c) => c >= '0' && c <= '9';
  const isWord = (c) => (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c === '_' || isDigit(c);

  function highlight(src) {
    let out = '';
    let i = 0;
    while (i < src.length) {
      const ch = src[i];
      if (ch === '#') {
        let j = src.indexOf('\n', i);
        if (j === -1) j = src.length;
        out += '<span class="tok-com">' + esc(src.slice(i, j)) + '</span>';
        i = j;
        continue;
      }
      if (ch === '"' || ch === "'") {
        const quote = src.slice(i, i + 3) === ch + ch + ch ? ch + ch + ch : ch;
        let j = i + quote.length;
        while (j < src.length) {
          if (src[j] === '\\') { j += 2; continue; }
          if (src.slice(j, j + quote.length) === quote) { j += quote.length; break; }
          j += 1;
        }
        out += '<span class="tok-str">' + esc(src.slice(i, j)) + '</span>';
        i = j;
        continue;
      }
      if (isDigit(ch)) {
        let j = i;
        while (j < src.length && (isDigit(src[j]) || src[j] === '.')) j += 1;
        out += '<span class="tok-num">' + esc(src.slice(i, j)) + '</span>';
        i = j;
        continue;
      }
      if (isWord(ch)) {
        let j = i;
        while (j < src.length && isWord(src[j])) j += 1;
        const word = src.slice(i, j);
        let k = j;
        while (k < src.length && src[k] === ' ') k += 1;
        let cls = '';
        if (KEYWORDS.has(word)) cls = 'tok-kw';
        else if (CONSTS.has(word)) cls = 'tok-const';
        else if (src[k] === '(') cls = 'tok-call';
        out += cls ? '<span class="' + cls + '">' + esc(word) + '</span>' : esc(word);
        i = j;
        continue;
      }
      out += esc(ch);
      i += 1;
    }
    return out;
  }

  /* Python blocks: the code-line spans inside a .code[data-lang="python"] block,
     any element carrying data-lang="python" itself (the intro script preview),
     and the .iface-code preview. Other iface figures stay images, and the
     pseudo-code .codebox lines are not Python so they are never selected.
     Every slice goes through esc() before a span is opened, so the source text
     can never inject markup. */
  document.querySelectorAll('.code[data-lang="python"] .code-text, [data-lang="python"]:not(.code), .iface-code').forEach((el) => {
    el.innerHTML = highlight(el.textContent);
  });

  /* JSON and Python-literal output in the run boxes: keys, strings, numbers and
     the three literals get the syntax hues so a result reads like data rather
     than like a paragraph. */
  function highlightData(src) {
    let out = '';
    let i = 0;
    while (i < src.length) {
      const ch = src[i];
      if (ch === '"' || ch === "'") {
        let j = i + 1;
        while (j < src.length) {
          if (src[j] === '\\') { j += 2; continue; }
          if (src[j] === ch) { j += 1; break; }
          j += 1;
        }
        const text = src.slice(i, j);
        let k = j;
        while (k < src.length && src[k] === ' ') k += 1;
        out += '<span class="' + (src[k] === ':' ? 'tok-kw' : 'tok-str') + '">' + esc(text) + '</span>';
        i = j;
        continue;
      }
      if (isDigit(ch) || (ch === '-' && isDigit(src[i + 1] || ''))) {
        let j = i + 1;
        while (j < src.length && (isDigit(src[j]) || src[j] === '.')) j += 1;
        out += '<span class="tok-num">' + esc(src.slice(i, j)) + '</span>';
        i = j;
        continue;
      }
      if (isWord(ch)) {
        let j = i;
        while (j < src.length && isWord(src[j])) j += 1;
        const word = src.slice(i, j);
        const literal = ['true', 'false', 'null', 'True', 'False', 'None'].indexOf(word) !== -1;
        out += literal ? '<span class="tok-const">' + esc(word) + '</span>' : esc(word);
        i = j;
        continue;
      }
      if ('{}[]:,'.indexOf(ch) !== -1) {
        out += '<span class="tok-com">' + esc(ch) + '</span>';
        i += 1;
        continue;
      }
      out += esc(ch);
      i += 1;
    }
    return out;
  }

  document.querySelectorAll('[data-lang="data"]').forEach((el) => {
    el.innerHTML = highlightData(el.textContent);
  });
})();
