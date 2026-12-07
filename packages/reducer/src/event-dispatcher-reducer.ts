import { eventDispatcher } from "@sandy-likes-code/event-dispatcher";
import {
	bindDispatcher,
	type EventDispatcher,
	type EventDispatcherArrayValues,
	type ReadonlyEventDispatcher,
} from "@sandy-likes-code/event-dispatcher.common";

export const reducerEventDispatcher =
	<TARGET>() =>
	<const S extends readonly ReadonlyEventDispatcher<unknown>[]>(
		initialValue: TARGET,
		sources: S,
		reduce: (values: EventDispatcherArrayValues<S>, current: TARGET) => TARGET,
		areEqual: (a: TARGET, b: TARGET) => boolean = Object.is
	): EventDispatcher<TARGET> => {
		const target = eventDispatcher(initialValue);
		bindDispatcher(target, sources, reduce, areEqual);
		return target;
	};
