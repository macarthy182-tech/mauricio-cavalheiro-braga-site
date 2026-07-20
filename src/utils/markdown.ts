/**
 * Parser de Markdown simples e seguro para renderizar os artigos do blog
 * sem dependências complexas propensas a falhas de versão.
 */
export function parseMarkdown(markdown: string): string {
  if (!markdown) return '';

  let html = markdown;

  // Escapa HTML perigoso básico para prevenir XSS
  html = html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // 1. Títulos
  html = html.replace(/^##\s+(.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^###\s+(.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^####\s+(.+)$/gm, '<h4>$1</h4>');

  // 2. Negrito
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  // 3. Itálico
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

  // 4. Blockquotes
  html = html.replace(/^>\s+(.+)$/gm, '<blockquote>$1</blockquote>');

  // 5. Links
  // [texto](url) -> <a href="url" target="_blank" rel="noopener noreferrer">texto</a>
  html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:var(--theme-accent);text-decoration:underline;">$1</a>');

  // 6. Listas não ordenadas
  // Transforma linhas com - ou * em itens de lista
  // Primeiro, resolvemos os itens individuais
  html = html.replace(/^\s*[-*]\s+(.+)$/gm, '<li>$1</li>');
  
  // 7. Parágrafos
  // Qualquer bloco de texto separado por duas quebras de linha vira um parágrafo <p>,
  // exceto se já for uma tag estrutural (h2, h3, li, blockquote)
  const lines = html.split(/\n\n+/);
  const processedLines = lines.map(line => {
    const trimmed = line.trim();
    if (!trimmed) return '';
    if (
      trimmed.startsWith('<h2') || 
      trimmed.startsWith('<h3') || 
      trimmed.startsWith('<h4') || 
      trimmed.startsWith('<li') || 
      trimmed.startsWith('<blockquote')
    ) {
      return trimmed;
    }
    // Agrupa itens de lista vizinhos em <ul>
    if (trimmed.startsWith('<li>')) {
      return `<ul>${trimmed}</ul>`;
    }
    return `<p>${trimmed}</p>`;
  });

  return processedLines.join('\n');
}
export default parseMarkdown;
