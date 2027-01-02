import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const require = createRequire(import.meta.url);
function load(path, overrides = {}) {
  const source = readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, { compilerOptions: {
    jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020,
  }});
  const exports = {};
  const resolve = id => id.endsWith('.css') ? { default: {} } : overrides[id] ?? require(id);
  new Function('exports', 'require', outputText)(exports, resolve);
  return exports;
}

test('404 renders working recovery paths and an accessible bottle without hydration', () => {
  const bottle = load('components/WrongDoseBottle.tsx');
  const page = load('app/not-found.tsx', { '@/components/WrongDoseBottle': bottle });
  const html = renderToStaticMarkup(React.createElement(page.default));
  for (const path of ['/', '/notes/', '/syllabus/', '/tools/', '/viva-questions/']) {
    assert.ok(html.includes(`href="${path}"`), path);
  }
  assert.ok(html.includes('action="/search/"') && html.includes('name="q"'));
  assert.ok(html.includes('data-wrong-dose-bottle="true"'));
  assert.ok(html.includes('aria-live="polite"'), 'quote changes must be announced');
});
