import { useState } from "react";

import DateField from "@/components/shared/date-field/DateField";

export default function DateFieldEntry() {
  const [value, setValue] = useState("");

  return (
    <div className="w-56">
      <DateField
        label="Data"
        placeholder="dd/mm/aaaa"
        value={value}
        onChange={setValue}
      />
    </div>
  );
}
