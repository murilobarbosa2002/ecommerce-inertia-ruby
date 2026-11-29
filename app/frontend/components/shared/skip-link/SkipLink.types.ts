export interface SkipLinkProps {
  // id do elemento que recebe o foco (precisa de tabIndex={-1} se não for
  // focável por natureza, ex. <main>).
  targetId: string;
}
