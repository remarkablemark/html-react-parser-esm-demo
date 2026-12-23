import assert from 'node:assert/strict';
import test from 'node:test';
import parse, {
  attributesToProps,
  domToReact,
  htmlToDOM,
} from 'html-react-parser';

test('parse', () => {
  assert.deepEqual(parse(''), []);
  assert.equal(parse('<div>hi</div>').type, 'div');
});

test('attributesToProps', () => {
  assert.deepEqual(attributesToProps({ id: 'foo' }), { id: 'foo' });
});

test('domToReact', () => {
  assert.deepEqual(domToReact([]), []);
});

test('htmlToDOM', () => {
  const dom = htmlToDOM('<p>hi</p>');
  assert.equal(dom.length, 1);
  assert.equal(dom[0].type, 'tag');
});
