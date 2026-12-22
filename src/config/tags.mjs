// Vocabulário FECHADO de tags: fonte única do schema, do ícone da capa, do "Leia também", dos chips e da busca.
// Tag é funcionalidade ou instrumento do app — nunca hinário, denominação ou público.
// id: minúsculo, sem acento, singular. name: o rótulo que o leitor vê (a palavra literal da tela do app).
// Para uma tag nova: acrescente uma linha aqui (e um ícone em cover-icons.mjs, se for um assunto novo).
export const TAGS = {
  partitura: { name: 'Partitura', icon: 'partitura' },
  tom: { name: 'Tom', icon: 'arrow-up-down' },
  capotraste: { name: 'Capotraste', icon: 'capotraste' },
  violao: { name: 'Violão', icon: 'music' },
  cifra: { name: 'Cifra', icon: 'music' },
  afinador: { name: 'Afinador', icon: 'gauge' },
  microfone: { name: 'Microfone', icon: 'mic' },
  offline: { name: 'Sem internet', icon: 'wifi-off' },
  favoritos: { name: 'Favoritos', icon: 'bookmark' },
  colecoes: { name: 'Coleções', icon: 'folder' },
};
export const TAG_IDS = Object.keys(TAGS);
export const MAX_TAGS = 3;
