export interface DateFieldProps {
  id?: string;
  // yyyy-MM-dd, "" quando não escolhida.
  value: string;
  onChange: (value: string) => void;
  // Nome acessível do campo (o rótulo visível fica por conta de quem usa).
  label: string;
  placeholder: string;
  // yyyy-MM-dd: datas fora do limite ficam desabilitadas.
  min?: string;
  max?: string;
}
