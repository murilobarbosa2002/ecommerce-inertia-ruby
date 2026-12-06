import { type InputHTMLAttributes } from "react";
import { type UseFormRegisterReturn } from "react-hook-form";

export type FormFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id"
> & {
  id: string;
  label: string;
  error?: string;
  // Texto de apoio abaixo do campo, ligado a ele por aria-describedby.
  hint?: string;
  // Classes extras do campo (ex. o código de 6 dígitos, grande e centralizado).
  inputClassName?: string;
  register: UseFormRegisterReturn;
};
