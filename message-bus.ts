/**
 * Simple Message Broker Bus (ESB) for JSON messages
 */

export type MessageHandler<T = any> = (message: T) => void | Promise<void>;

export interface Subscription {
  unsubscribe: () => void;
}

export class MessageBus {
  private subscribers: Map<string, Set<MessageHandler>> = new Map();

  /**
   * Subscribe to messages on a specific topic
   */
  subscribe<T = any>(topic: string, handler: MessageHandler<T>): Subscription {
    if (!this.subscribers.has(topic)) {
      this.subscribers.set(topic, new Set());
    }

    this.subscribers.get(topic)!.add(handler);

    return {
      unsubscribe: () => {
        const handlers = this.subscribers.get(topic);
        if (handlers) {
          handlers.delete(handler);
          if (handlers.size === 0) {
            this.subscribers.delete(topic);
          }
        }
      },
    };
  }

  /**
   * Publish a message to all subscribers of a topic
   */
  async publish<T = any>(topic: string, message: T): Promise<void> {
    const handlers = this.subscribers.get(topic);

    if (!handlers || handlers.size === 0) {
      return;
    }

    const promises: Promise<void>[] = [];

    for (const handler of handlers) {
      try {
        const result = handler(message);
        if (result instanceof Promise) {
          promises.push(result);
        }
      } catch (error) {
        console.error(`Error in handler for topic "${topic}":`, error);
      }
    }

    if (promises.length > 0) {
      await Promise.all(promises);
    }
  }

  /**
   * Get the number of subscribers for a topic
   */
  getSubscriberCount(topic: string): number {
    return this.subscribers.get(topic)?.size ?? 0;
  }

  /**
   * Get all active topics
   */
  getTopics(): string[] {
    return Array.from(this.subscribers.keys());
  }

  /**
   * Clear all subscribers
   */
  clear(): void {
    this.subscribers.clear();
  }

  /**
   * Clear all subscribers for a specific topic
   */
  clearTopic(topic: string): void {
    this.subscribers.delete(topic);
  }
}

// Export a singleton instance
export const messageBus = new MessageBus();
