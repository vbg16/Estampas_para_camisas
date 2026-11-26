/* global figma, __html__ */
figma.showUI(__html__, { width: 360, height: 460 });

function audit(root) {
  const report = { nodes: 0, vectors: 0, texts: 0, imagePaints: 0, issues: [] };
  function visit(node) {
    report.nodes++;
    if (['VECTOR', 'BOOLEAN_OPERATION', 'RECTANGLE', 'ELLIPSE', 'POLYGON', 'STAR', 'LINE'].includes(node.type)) report.vectors++;
    if (node.type === 'TEXT') report.texts++;
    for (const field of ['fills', 'strokes']) {
      if (Array.isArray(node[field])) {
        report.imagePaints += node[field].filter(p => p.type === 'IMAGE').length;
      }
    }
    if (node.type === 'INSTANCE') report.issues.push('Instância: verificar editabilidade dos elementos internos.');
    if (Array.isArray(node.effects) && node.effects.length) report.issues.push('Efeitos: verificar possível rasterização na exportação.');
    if (node.children) node.children.forEach(visit);
  }
  visit(root);
  if (report.imagePaints) report.issues.push('Há preenchimentos rasterizados na seleção.');
  if (!report.vectors) report.issues.push('Nenhuma geometria vetorial encontrada.');
  return report;
}

figma.ui.onmessage = async (message) => {
  try {
    if (!message || typeof message !== 'object') throw new Error('Mensagem inválida.');
    if (message.type === 'create-project') {
      const { name, concept, width, height } = message;
      if (typeof name !== 'string' || !name.trim() || name.length > 120) throw new Error('Informe um nome de até 120 caracteres.');
      if (typeof concept !== 'string' || !concept.trim() || concept.length > 4000) throw new Error('Informe um conceito de até 4000 caracteres.');
      if (![width, height].every(n => Number.isInteger(n) && n >= 100 && n <= 10000)) throw new Error('Dimensões devem ser inteiros entre 100 e 10000 px.');
      await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
      // All asynchronous prerequisites finish before document changes begin.
      const created = [];
      try {
        const briefing = figma.createFrame();
        created.push(briefing);
        briefing.name = `${name.trim()} / 01 — BRIEFING`;
        briefing.resize(720, 480);
        briefing.x = figma.viewport.center.x;
        briefing.y = figma.viewport.center.y;
        const text = figma.createText();
        created.push(text);
        text.fontName = { family: 'Inter', style: 'Regular' };
        text.fontSize = 20;
        text.characters = `${name.trim()}\nEstado: BRIEFING\n\n${concept.trim()}\n\nÁrea prevista: ${width} × ${height} px\nArte ainda não produzida ou aprovada.`;
        text.resize(656, 400);
        text.textAutoResize = 'HEIGHT';
        briefing.appendChild(text);
        text.x = 32;
        text.y = 32;
        briefing.resize(720, Math.max(480, text.height + 64));
        const master = figma.createFrame();
        created.push(master);
        master.name = `${name.trim()} / 03 — MASTER VECTOR / EM CONSTRUÇÃO`;
        master.resize(width, height);
        master.fills = [];
        master.x = briefing.x + 820;
        master.y = briefing.y;
        master.setPluginData('estudio.status', 'BRIEFING');
        master.setPluginData('estudio.concept', concept.trim());
        figma.currentPage.selection = [briefing, master];
        figma.viewport.scrollAndZoomIntoView([briefing, master]);
        figma.ui.postMessage({ type: 'success', text: 'Briefing e área master transparente criados. A arte ainda precisa ser construída e validada.', nodeId: master.id });
      } catch (error) {
        created.reverse().forEach(node => { if (!node.removed) node.remove(); });
        throw error;
      }
    } else if (message.type === 'audit-selection') {
      if (figma.currentPage.selection.length !== 1) throw new Error('Selecione exatamente um frame ou grupo para inspecionar.');
      figma.ui.postMessage({ type: 'audit', report: audit(figma.currentPage.selection[0]) });
    } else throw new Error('Operação desconhecida.');
  } catch (error) {
    figma.ui.postMessage({ type: 'error', text: error.message || 'Falha na operação.' });
  }
};
