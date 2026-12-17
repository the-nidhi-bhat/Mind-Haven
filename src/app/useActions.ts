import { useRef, useEffect } from "react";
import { authorize } from "../lib/session";
export function useActions<T>(mount: () => T, protectedPage: boolean) {
  const actions = useRef<T | null>(null);
  useEffect(() => {
    if (actions.current === null && (!protectedPage || authorize()))
      actions.current = mount();
  }, [mount, protectedPage]);
  return actions;
}
