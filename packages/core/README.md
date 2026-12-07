# @sandy-likes-code/event-dispatcher

Creates value-based event dispatchers.

```ts
import { eventDispatcher } from "@sandy-likes-code/event-dispatcher";

const dispatcher = eventDispatcher(0);
const unsubscribe = dispatcher.onValue((value) => console.log(value));
dispatcher.fire(1);
unsubscribe();
```

See the [repository](https://github.com/SandyGifford/event-dispatcher) for development instructions.
