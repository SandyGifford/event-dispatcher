# @sandy-likes-code/event-dispatcher.reducer

Creates derived dispatchers with `reducerEventDispatcher`.

## Combining sources

```ts
import { eventDispatcher } from "@sandy-likes-code/event-dispatcher";
import { reducerEventDispatcher } from "@sandy-likes-code/event-dispatcher.reducer";

const left = eventDispatcher(2);
const right = eventDispatcher(3);
const sum = reducerEventDispatcher<number>()(0, [left, right], ([a, b]) => a + b);

const unsubscribe = sum.onValue((value) => console.log(value)); // Logs 5.
left.fire(4); // Logs 7.
unsubscribe();
```

The reducer synchronizes with its sources while the derived dispatcher has value
listeners. It stops listening to the sources when its last value listener unsubscribes.

## Selecting a property

```ts
import { eventDispatcher } from "@sandy-likes-code/event-dispatcher";
import { reducerEventDispatcher } from "@sandy-likes-code/event-dispatcher.reducer";

const user = eventDispatcher({ name: "Ada", score: 1 });
const name = reducerEventDispatcher<string>()("", [user], ([value]) => value.name);

const unsubscribe = name.onValue((value) => console.log(value)); // Logs "Ada".
user.fire({ name: "Ada", score: 2 }); // No notification: the name is unchanged.
user.fire({ name: "Grace", score: 2 }); // Logs "Grace".
unsubscribe();
```

By default, the reducer uses `Object.is` to avoid firing when the selected value
hasn't changed.

See the [repository](https://github.com/SandyGifford/event-dispatcher) for development instructions.
