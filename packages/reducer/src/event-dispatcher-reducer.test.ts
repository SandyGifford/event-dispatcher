import { expect, it } from "vitest";
import { eventDispatcher } from "@sandy-likes-code/event-dispatcher";
import { reducerEventDispatcher } from "./event-dispatcher-reducer.js";

it("synchronizes from sources while subscribed and stops after unmounting", () => {
	const source = eventDispatcher(2);
	const reduced = reducerEventDispatcher<number>()(0, [source], ([value]) => value * 2);
	const received: number[] = [];

	const unsubscribe = reduced.onValue(({ value }) => received.push(value));
	expect(reduced.get()).toBe(4);
	source.fire(3);
	expect(reduced.get()).toBe(6);
	expect(received).toEqual([4, 6]);

	unsubscribe();
	source.fire(4);
	expect(reduced.get()).toBe(6);
});
