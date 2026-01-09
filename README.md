# Simple Message Broker Bus (ESB)

A lightweight, type-safe message broker for TypeScript that enables publish/subscribe messaging with JSON payloads.

## Features

- ✅ Type-safe message publishing and subscription
- ✅ Topic-based routing
- ✅ Support for sync and async handlers
- ✅ Multiple subscribers per topic
- ✅ Easy unsubscription
- ✅ Singleton or instance-based usage
- ✅ Topic management utilities

## Installation

```bash
npm install
```

## Usage

### Basic Example

```typescript
import { messageBus } from './message-bus';

// Define your message type
interface UserEvent {
  userId: string;
  action: string;
}

// Subscribe to a topic
const subscription = messageBus.subscribe<UserEvent>('user.events', (event) => {
  console.log(`User ${event.userId} performed: ${event.action}`);
});

// Publish a message
messageBus.publish<UserEvent>('user.events', {
  userId: '123',
  action: 'login'
});

// Unsubscribe when done
subscription.unsubscribe();
```

### Async Handlers

```typescript
messageBus.subscribe('data.process', async (data) => {
  await processData(data);
  console.log('Processing complete');
});

await messageBus.publish('data.process', { /* data */ });
```

### Multiple Subscribers

```typescript
// Multiple handlers can subscribe to the same topic
messageBus.subscribe('notifications', handler1);
messageBus.subscribe('notifications', handler2);
messageBus.subscribe('notifications', handler3);

// All handlers will receive the message
messageBus.publish('notifications', { message: 'Hello!' });
```

## API

### `subscribe<T>(topic: string, handler: MessageHandler<T>): Subscription`
Subscribe to messages on a specific topic.

### `publish<T>(topic: string, message: T): Promise<void>`
Publish a message to all subscribers of a topic.

### `getSubscriberCount(topic: string): number`
Get the number of subscribers for a topic.

### `getTopics(): string[]`
Get all active topics.

### `clear(): void`
Clear all subscribers.

### `clearTopic(topic: string): void`
Clear all subscribers for a specific topic.

## Running Examples

```bash
npm run dev
```
