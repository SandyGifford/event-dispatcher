# @sandy-likes-code/event-dispatcher.react

Provides hooks for event dispatchers. React 19 is a peer dependency.

`useEventDispatcherState` initializes from the dispatcher's current value and updates
when the dispatcher fires:

```tsx
import { eventDispatcher } from "@sandy-likes-code/event-dispatcher";
import { useEventDispatcherState } from "@sandy-likes-code/event-dispatcher.react";

const counter = eventDispatcher(0);

function Counter() {
	const value = useEventDispatcherState(counter);
  
	return <button onClick={() => counter.fire(counter.get() + 1)}>{value}</button>;
}
```

`useEventDispatcher` is also available for subscribing with your own listener.
The listener receives an event object, so access the dispatched value through
its `value` property:

```tsx
import { eventDispatcher } from "@sandy-likes-code/event-dispatcher";
import { useEventDispatcher } from "@sandy-likes-code/event-dispatcher.react";

const counter = eventDispatcher(0);

function CounterLogger() {
	useEventDispatcher(counter, ({ value }) => {
		console.log("Counter value:", value);
	});

	return <button onClick={() => counter.fire(counter.get() + 1)}>{value}</button>;
}
```

Both hooks subscribe in an effect and unsubscribe when the component unmounts or the
dispatcher changes. If the dispatcher changes, `useEventDispatcherState` keeps its
previous value until the new dispatcher reports a value.

See the [repository](https://github.com/SandyGifford/event-dispatcher) for development instructions.
