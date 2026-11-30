import { router } from "@inertiajs/react";
import { useEffect } from "react";

import NavigationProgressBar from "./NavigationProgressBar";
import useNavigationProgress from "./useNavigationProgress";

export default function NavigationProgress() {
  const { state, start, finish } = useNavigationProgress();

  useEffect(() => {
    const removeStart = router.on("start", start);
    const removeFinish = router.on("finish", finish);

    return () => {
      removeStart();
      removeFinish();
    };
  }, [start, finish]);

  return <NavigationProgressBar {...state} />;
}
