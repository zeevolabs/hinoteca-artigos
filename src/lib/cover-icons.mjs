// Ícones Lucide (traço, 24x24) das capas geradas. Para um assunto novo: acrescente a chave aqui
// e, se quiser que as tags a escolham sozinhas, o `icon` da tag em src/config/tags.mjs.
import { TAGS } from '../config/tags.mjs';

export const ICONS = {
  'book-open': { alt: 'um livro aberto', paths: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>' },
  mic: { alt: 'um microfone', paths: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>' },
  gauge: { alt: 'um medidor de afinação', paths: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>' },
  music: { alt: 'uma nota musical', paths: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>' },
  // Folha com uma nota, no traço da Lucide.
  partitura: { alt: 'uma folha de partitura com uma nota musical', paths: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M11 17v-7l4.5 1.5"/><circle cx="9" cy="17" r="2"/>' },
  'arrow-up-down': { alt: 'setas de subir e descer o tom', paths: '<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>' },
  'wifi-off': { alt: 'um sinal de internet cortado', paths: '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>' },
  bookmark: { alt: 'um marcador de página', paths: '<path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>' },
  // Desenho próprio no traço da Lucide (ela não tem capotraste): braço visto de frente, cordas na
  // vertical e o capotraste atravessado. Serve para violão e ukulele.
  capotraste: { alt: 'um capotraste preso no braço do instrumento', paths: '<path d="M8 3.5v5"/><path d="M11 3.5v5"/><path d="M14 3.5v5"/><path d="M17 3.5v5"/><path d="M8 13.5v7"/><path d="M11 13.5v7"/><path d="M14 13.5v7"/><path d="M17 13.5v7"/><rect x="3" y="8.5" width="18" height="5" rx="2.5"/>' },
  folder: { alt: 'uma pasta', paths: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>' },
};
export const ICON_KEYS = Object.keys(ICONS);


// Ícone da capa: o campo `coverIcon` do post, ou o PRIMEIRO que as tags reconhecem (a ordem das tags
// importa), ou o livro aberto. Devolve também de onde veio a escolha.
export function pickIconWithSource(tags = [], explicit) {
  if (explicit && ICONS[explicit]) return { key: explicit, source: 'coverIcon' };
  for (const t of tags) if (TAGS[t]?.icon) return { key: TAGS[t].icon, source: `tag "${t}"` };
  return { key: 'book-open', source: 'padrão (nenhuma tag reconhecida)' };
}
export const pickIcon = (tags, explicit) => pickIconWithSource(tags, explicit).key;
