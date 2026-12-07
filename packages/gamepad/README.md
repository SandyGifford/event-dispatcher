# @sandy-likes-code/event-dispatcher.gamepad

Browser gamepad input as event dispatchers. Subscribe to merged direction input:

```ts
import { allGamepadDirection } from "@sandy-likes-code/event-dispatcher.gamepad";

const unsubscribe = allGamepadDirection.onValue(({ x, y }) => {
	console.log(x, y);
});

// Stop listening when input is no longer needed.
unsubscribe();
```

The package also exports `allGamepad`, `gamepadByPlayerFamily`, and
`getDispatcherForButton`. Polling uses the browser Gamepad API and animation frames
and stops when the last subscriber unsubscribes.

See the [repository](https://github.com/SandyGifford/event-dispatcher) for development instructions.
