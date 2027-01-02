import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
import {createRequire} from 'node:module';
import {renderToStaticMarkup} from 'react-dom/server';
import {createElement} from 'react';

const require = createRequire(import.meta.url);
const source = readFileSync(new URL('../components/FooterBeaker.tsx', import.meta.url), 'utf8');
const {outputText} = ts.transpileModule(source, {compilerOptions: {
  jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020,
}});
const api = {};
new Function('require', 'exports', outputText)(name => name.endsWith('.css') ? {default: {}} : require(name), api);
assert.equal(typeof api.nextTitrationStage, 'function');
let stage = 0;
for (const expected of [1, 2, 3, 0]) {
  stage = api.nextTitrationStage(stage);
  assert.equal(stage, expected);
}
const html = renderToStaticMarkup(createElement(api.FooterBeaker));
assert.match(html, /aria-live="polite"/);
assert.match(html, /Tap to add a drop/i);
assert.match(html, /data-titration-stage="0"/);
