# @event-dispatcher/core

Creates value-based event dispatchers.

```ts
import { eventDispatcher } from "@event-dispatcher/core";

const dispatcher = eventDispatcher(0);
const unsubscribe = dispatcher.onValue((value) => console.log(value));
dispatcher.fire(1);
unsubscribe();
```

See the [repository](https://github.com/SandyGifford/event-dispatcher) for development instructions.
