export interface PointerRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

// Posição do ponteiro em pixels, relativa ao canto superior esquerdo do
// elemento — alimenta as variáveis --mx/--my do brilho que segue o cursor.
export function pointerOffset(
  clientX: number,
  clientY: number,
  rect: PointerRect,
): { x: number; y: number } {
  return { x: clientX - rect.left, y: clientY - rect.top };
}

// Posição do ponteiro relativa ao centro do elemento, de -0.5 (borda
// esquerda/superior) a 0.5 (borda direita/inferior). Elemento sem área
// (largura ou altura zero) devolve 0, para nunca produzir NaN/Infinity.
export function pointerRatio(
  clientX: number,
  clientY: number,
  rect: PointerRect,
): { x: number; y: number } {
  if (rect.width === 0 || rect.height === 0) return { x: 0, y: 0 };

  return {
    x: (clientX - rect.left) / rect.width - 0.5,
    y: (clientY - rect.top) / rect.height - 0.5,
  };
}

// Toque não tem "passar por cima": os efeitos de ponteiro valem só para
// mouse e caneta.
export function isHoverPointer(pointerType: string): boolean {
  return pointerType !== "touch";
}
