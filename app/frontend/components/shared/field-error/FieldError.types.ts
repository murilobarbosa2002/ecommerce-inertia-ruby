import { type ReactNode } from "react";

export interface FieldErrorProps {
  // Id que o campo aponta em aria-describedby para anunciar o erro.
  id?: string;
  children: ReactNode;
}
