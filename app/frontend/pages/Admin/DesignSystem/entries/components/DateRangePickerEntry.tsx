import { useState } from "react";

import DateRangePicker from "@/components/shared/date-range-picker/DateRangePicker";
import { type DateRangePickerValue } from "@/components/shared/date-range-picker/DateRangePicker.types";

export default function DateRangePickerEntry() {
  const [value, setValue] = useState<DateRangePickerValue>({
    from: "",
    to: "",
    fromTime: "",
    toTime: "",
  });

  return <DateRangePicker {...value} onChange={setValue} />;
}
