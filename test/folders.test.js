import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanFolders, groupThemes, parseFoldersFile, exportFolders, sameFolders } from '../src/themes/folders.js';

const ids = ['a', 'b', 'c', 'd'];

test('cleanFolders toglie temi sconosciuti, ripetuti e cartelle senza nome', () => {
  const out = cleanFolders([
    { id: 'x', name: ' Scuola ', themes: ['a', 'zz', 'a', 'b'] },
    { id: 'y', name: '', themes: ['c'] },
    { id: 'x', name: 'Altro', themes: ['b', 'c'] },
  ], ids);
  assert.deepEqual(out, [
    { id: 'x', name: 'Scuola', themes: ['a', 'b'] },
    { id: 'x-2', name: 'Altro', themes: ['c'] },
  ]);
});

test('groupThemes mette a parte i temi senza cartella, in ordine', () => {
  const g = groupThemes([{ id: 'f', name: 'F', themes: ['c', 'a'] }, { id: 'v', name: 'Vuota', themes: [] }], ids);
  assert.deepEqual(g.folders.map((f) => f.themes), [['c', 'a'], []]);
  assert.deepEqual(g.loose, ['b', 'd']);
});

test('file cartelle: andata e ritorno, formati sbagliati ignorati', () => {
  const list = [{ id: 'f', name: 'F', themes: ['a'] }];
  assert.deepEqual(parseFoldersFile(exportFolders(list)), list);
  assert.deepEqual(parseFoldersFile('{"format":"altro","folders":[1]}'), []);
  assert.deepEqual(parseFoldersFile('non json'), []);
  assert.ok(sameFolders(list, [{ id: 'f', name: ' F ', themes: ['a', 'zz'] }], ids));
});
