import { afterEach, expect, it, vi } from "vitest";
import type { GamepadState, GamepadStick } from "./index.js";

afterEach(() => vi.unstubAllGlobals());

const makeGamepad = (
	timestamp: number,
	axes: number[],
	buttons: GamepadButton[],
	index = 0
): Gamepad =>
	({
		axes,
		buttons,
		connected: true,
		id: "test-pad",
		index,
		mapping: "standard",
		timestamp,
		vibrationActuator: {
			type: "dual-rumble",
			playEffect: vi.fn(),
			reset: vi.fn(),
		},
	}) as Gamepad;

it("cascades gamepad values and stops polling after the last unsubscribe", async () => {
	const gamepads: (Gamepad | null)[] = [];
	const scheduledFrames = new Map<number, FrameRequestCallback>();
	let nextFrameId = 0;
	const requestFrame = vi.fn((callback: FrameRequestCallback) => {
		const id = ++nextFrameId;
		scheduledFrames.set(id, callback);
		return id;
	});
	const cancelFrame = vi.fn((id: number) => {
		scheduledFrames.delete(id);
	});

	vi.stubGlobal("navigator", { getGamepads: () => gamepads });
	vi.stubGlobal("requestAnimationFrame", requestFrame);
	vi.stubGlobal("cancelAnimationFrame", cancelFrame);

	const gamepadUtils = await import("./index.js");
	const playerGamepad = gamepadUtils.gamepadByPlayerFamily(1);
	const secondPlayerGamepad = gamepadUtils.gamepadByPlayerFamily(2);
	const direction = gamepadUtils.allGamepadDirection;
	const playerValues: (GamepadState | undefined)[] = [];
	const secondPlayerValues: (GamepadState | undefined)[] = [];
	const directionValues: GamepadStick[] = [];
	const unsubscribers = [
		playerGamepad.on("value", ({ value }) => playerValues.push(value)),
		secondPlayerGamepad.on("value", ({ value }) => secondPlayerValues.push(value)),
		direction.on("value", ({ value }) => directionValues.push(value)),
	];

	const pollNextFrame = () => {
		const entry = scheduledFrames.entries().next().value as
			[number, FrameRequestCallback] | undefined;
		expect(entry).toBeDefined();
		const [id, callback] = entry!;
		scheduledFrames.delete(id);
		callback(0);
	};

	const buttons = Array.from({ length: 17 }, () => ({
		pressed: false,
		touched: false,
		value: 0,
	}));
	buttons[0] = { pressed: true, touched: true, value: 1 };
	gamepads.push(makeGamepad(1, [0.02, 0, 0, 0], buttons));
	pollNextFrame();

	expect(playerValues.at(-1)?.axes).toEqual([0, 0, 0, 0]);
	expect(playerValues.at(-1)?.buttons[0]?.pressed).toBe(true);
	expect(playerValues.at(-1)?.index).toBe(0);

	gamepads[0] = makeGamepad(2, [0.4, 0, 0, 0], buttons);
	pollNextFrame();
	expect(playerValues.at(-1)?.axes).toEqual([0.4, 0, 0, 0]);
	expect(directionValues.at(-1)).toEqual({ x: 0.4, y: 0 });

	gamepads.push(makeGamepad(1, [0, 0, 0, 0], buttons, 1));
	pollNextFrame();
	const secondPlayer = secondPlayerGamepad.get();
	expect(secondPlayer?.index).toBe(1);

	gamepads[0] = makeGamepad(3, [0.6, 0, 0, 0], buttons);
	pollNextFrame();
	expect(playerGamepad.get()?.axes[0]).toBe(0.6);
	expect(secondPlayerGamepad.get()).toBe(secondPlayer);

	gamepads[0] = null;
	pollNextFrame();
	expect(playerGamepad.get()).toBeUndefined();
	expect(playerValues.at(-1)).toBeUndefined();
	expect(secondPlayerGamepad.get()).toBe(secondPlayer);

	gamepads[1] = null;
	pollNextFrame();
	expect(secondPlayerGamepad.get()).toBeUndefined();
	expect(secondPlayerValues.at(-1)).toBeUndefined();

	unsubscribers.forEach((unsubscribe) => unsubscribe());
	expect(scheduledFrames.size).toBe(0);
	expect(cancelFrame).toHaveBeenCalledTimes(1);
});
