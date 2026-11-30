export interface SaveBarProps {
  // Nome acessível da barra (ex. "Salvar alterações").
  label: string;
  // Há alterações ainda não salvas.
  dirty: boolean;
  saving?: boolean;
  dirtyLabel: string;
  cleanLabel: string;
  submitLabel: string;
  savingLabel: string;
  discardLabel: string;
  // Descarta as alterações; sem isso o botão "Descartar" não aparece.
  onDiscard?: () => void;
}
