# @sandy-likes-code/event-dispatcher.family

Creates keyed families of event dispatchers with `eventDispatcherFamily`.

```ts
import { eventDispatcher } from "@sandy-likes-code/event-dispatcher";
import { eventDispatcherFamily } from "@sandy-likes-code/event-dispatcher.family";

const counters = eventDispatcherFamily((_id: string) => eventDispatcher(0));
const alice = counters("alice");
const unsubscribe = alice.onValue((value) => console.log(value));

counters("alice").fire(1); // Logs 1; the same key returns the same dispatcher.
unsubscribe();
```

The family evicts a dispatcher when its last value listener unsubscribes.
You can also remove a key with `counters.remove(key)` or clear the family with `counters.clear()`.

See the [repository](https://github.com/SandyGifford/event-dispatcher) for development instructions.
