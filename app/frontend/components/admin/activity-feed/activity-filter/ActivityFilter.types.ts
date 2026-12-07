export interface ActivityFilterValue {
  eventTypes: string[];
  from: string;
  to: string;
  fromTime: string;
  toTime: string;
}

export interface ActivityFilterProps {
  value: ActivityFilterValue;
  activeCount: number;
  eventTypeOptions: { value: string; label: string }[];
  onEventTypesChange: (eventTypes: string[]) => void;
  onRangeChange: (range: {
    from: string;
    to: string;
    fromTime: string;
    toTime: string;
  }) => void;
  onClear: () => void;
  // Só para teste: "agora" que define Hoje e Ontem.
  now?: Date;
}
