// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { eventDispatcher } from "@sandy-likes-code/event-dispatcher";
import { afterEach, expect, it, vi } from "vitest";
import { useEventDispatcherState } from "./event-dispatcher.react.js";

afterEach(cleanup);

it("initializes from the dispatcher, receives updates, and unsubscribes", () => {
	const dispatcher = eventDispatcher(1);
	const onUnmount = vi.fn();
	dispatcher.on("unmount", onUnmount);
	const { result, unmount } = renderHook(() => useEventDispatcherState(dispatcher));

	expect(result.current).toBe(1);
	act(() => dispatcher.fire(2));
	expect(result.current).toBe(2);
	unmount();
	expect(onUnmount).toHaveBeenCalledOnce();
});

it("switches subscriptions when the dispatcher changes", () => {
	const first = eventDispatcher(1);
	const second = eventDispatcher(10);
	const onUnmount = vi.fn();
	first.on("unmount", onUnmount);
	const { result, rerender } = renderHook(({ dispatcher }) => useEventDispatcherState(dispatcher), {
		initialProps: { dispatcher: first },
	});

	rerender({ dispatcher: second });
	expect(onUnmount).toHaveBeenCalledOnce();
	expect(result.current).toBe(1);
	act(() => first.fire(2));
	expect(result.current).toBe(1);
	act(() => second.fire(11));
	expect(result.current).toBe(11);
});

it("stores function values without invoking them as React state updaters", () => {
	const first = vi.fn(() => 1);
	const second = vi.fn(() => 2);
	const dispatcher = eventDispatcher<() => number>(first);
	const { result } = renderHook(() => useEventDispatcherState(dispatcher));

	expect(result.current).toBe(first);
	act(() => dispatcher.fire(second));
	expect(result.current).toBe(second);
	expect(first).not.toHaveBeenCalled();
	expect(second).not.toHaveBeenCalled();
});
