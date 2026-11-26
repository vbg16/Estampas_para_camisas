# Conexão com o Figma

O plugin em `figma-plugin/` executa diretamente no arquivo aberto no Figma Design. Não exige token, conta de serviço, servidor ou acesso à rede. Não é uma conexão remota de um agente de IA: as operações são acionadas pela interface do plugin dentro do editor.

## Instalar e executar

1. Clone ou baixe este repositório para seu computador.
2. Abra um arquivo editável no aplicativo desktop do Figma.
3. Em **Plugins → Development → Import plugin from manifest**, selecione `figma-plugin/manifest.json`.
4. Execute **Estúdio de Estampas** no menu de plugins de desenvolvimento.
5. Preencha nome, conceito e dimensões; clique em **Criar briefing e área master**.

Não há instalação de dependências ou compilação. O manifest carrega `code.js` e `ui.html` diretamente. Caso seu fluxo de publicação exija um ID emitido pelo Figma, crie o registro de plugin no Figma e substitua o ID local pelo ID fornecido antes de publicar na Community.

## Operações disponíveis

- Criar, na página atual, um frame de briefing com texto editável e um frame master transparente nas dimensões indicadas.
- Preservar os elementos existentes; cada execução cria um novo par de frames.
- Inspecionar exatamente um elemento selecionado e seus descendentes, contando nós, elementos geométricos, textos e preenchimentos de imagem em fills/strokes.
- Sinalizar instâncias e efeitos para revisão adicional.

A área master inicial está vazia e identificada como em construção. Não representa arte concluída. O plugin não gera conceitos, ilustrações, separações de cores ou arquivos de impressão. A inspeção não valida curvas, fidelidade visual, fontes, CMYK ou compatibilidade de exportação; não certifica uma arte como integralmente vetorial.

## Verificar

Execute na raiz do repositório:

```sh
node --check figma-plugin/code.js
node --test tests/figma-plugin.test.cjs
```

Os testes usam uma simulação da API para verificar criação, validação de parâmetros, falha de fonte e detecção de imagens. A integração real deve ser verificada no Figma: criar o projeto, conferir dimensões e transparência, editar o texto e inspecionar um grupo com vetor e imagem. Essa verificação no editor ainda não foi executada neste ambiente.
