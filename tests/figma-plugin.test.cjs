const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync('figma-plugin/code.js', 'utf8');
function setup(fontFails = false) {
  const messages = [], nodes = [];
  const figma = {
    showUI() {}, ui: { postMessage: m => messages.push(m) },
    currentPage: { selection: [] }, viewport: { center: { x: 0, y: 0 }, scrollAndZoomIntoView() {} },
    async loadFontAsync() { if (fontFails) throw Error('Fonte indisponível'); },
    createFrame: () => node('FRAME'), createText: () => node('TEXT')
  };
  function node(type) {
    const n = { type, id: String(nodes.length), height: 30, children: [],
      resize(w,h) { this.width=w; this.height=h; }, appendChild(c) { this.children.push(c); },
      setPluginData(k,v) { this[k]=v; }, remove() { this.removed=true; }
    };
    nodes.push(n); return n;
  }
  vm.runInNewContext(source, { figma, __html__: '' });
  return { figma, nodes, messages };
}
const valid = { type: 'create-project', name: 'Teste', concept: 'Conceito', width: 4500, height: 5400 };
test('cria briefing e master transparente sem substituir a seleção existente', async () => {
  const {figma,nodes,messages}=setup();
  await figma.ui.onmessage(valid);
  assert.equal(nodes.length,3);
  assert.equal(nodes[2].width,4500);
  assert.equal(nodes[2].fills.length,0);
  assert.equal(nodes[2]['estudio.status'],'BRIEFING');
  assert.equal(figma.currentPage.selection.length,2);
  assert.equal(messages[0].type,'success');
});
test('rejeita dimensão inválida antes de criar nós', async () => {
  const {figma,nodes,messages}=setup();
  await figma.ui.onmessage({...valid,width:NaN});
  assert.equal(nodes.length,0); assert.equal(messages[0].type,'error');
});
test('falha de fonte não deixa projeto parcial', async () => {
  const {figma,nodes,messages}=setup(true);
  await figma.ui.onmessage(valid);
  assert.equal(nodes.length,0); assert.equal(messages[0].type,'error');
});
test('inspeciona imagens em descendentes e contornos', async () => {
  const {figma,messages}=setup();
  figma.currentPage.selection=[{type:'FRAME',children:[{type:'VECTOR',fills:[{type:'IMAGE'}],strokes:[{type:'IMAGE'}]}]}];
  await figma.ui.onmessage({type:'audit-selection'});
  assert.equal(messages[0].report.imagePaints,2);
  assert.equal(messages[0].report.vectors,1);
  assert.ok(messages[0].report.issues.length);
});
test('seleção vazia gera erro explícito', async () => {
  const {figma,messages}=setup();
  await figma.ui.onmessage({type:'audit-selection'});
  assert.equal(messages[0].type,'error');
});
