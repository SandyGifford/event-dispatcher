import { useEffect, useState, type DependencyList } from "react";
import { useCallbackStable } from "./useCallbackStable.hook.js";
import type { ReadonlyEventDispatcher } from "@sandy-likes-code/event-dispatcher.common";

export const useEventDispatcher = <T>(
	dispatcher: ReadonlyEventDispatcher<T>,
	listener: (value: T) => unknown,
	dependencies: DependencyList = []
) => {
	const stable = useCallbackStable(listener);
	useEffect(() => {
		const onValue = ({ value }: { readonly value: T }) => stable(value);
		dispatcher.on("value", onValue);
		return () => dispatcher.off("value", onValue);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [dispatcher, ...dependencies]);
};

export const useEventDispatcherState = <T>(dispatcher: ReadonlyEventDispatcher<T>): T => {
	const [value, setValue] = useState<T>(() => dispatcher.get());
	useEventDispatcher(dispatcher, (next) => setValue(() => next));
	return value;
};
