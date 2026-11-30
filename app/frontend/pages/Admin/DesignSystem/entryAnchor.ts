// O id da entrada vira id de elemento do DOM; sem prefixo, uma entrada podia
// colidir com um seletor de id do próprio app (ex. #boot-screen, a tela de
// carregamento inicial, que é position: fixed e cobre a página inteira).
export default function entryAnchor(entryId: string): string {
  return `gallery-${entryId}`;
}
