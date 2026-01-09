/**
 * Example usage of the Message Bus
 */

import { transferOrders } from "./data";
import { MessageBus, messageBus } from "./message-bus";
import { TransferOrder } from "./types";

// Define your message types
interface UserCreatedEvent {
  userId: string;
  username: string;
  email: string;
  timestamp: number;
}

interface OrderPlacedEvent {
  orderId: string;
  userId: string;
  items: string[];
  total: number;
}

// Example 1: Using the singleton instance
function example1() {
  console.log("=== Example 1: Using Singleton ===");

  // Subscribe to user events
  const sub1 = messageBus.subscribe<UserCreatedEvent>(
    "user.created",
    (event) => {
      console.log("New user created:", event.username);
      console.log("Email:", event.email);
    }
  );

  // Another subscriber to the same topic
  const sub2 = messageBus.subscribe<UserCreatedEvent>(
    "user.created",
    (event) => {
      console.log("Sending welcome email to:", event.email);
    }
  );

  // Publish an event
  messageBus.publish<UserCreatedEvent>("user.created", {
    userId: "123",
    username: "johndoe",
    email: "john@example.com",
    timestamp: Date.now(),
  });

  // Unsubscribe when done
  setTimeout(() => {
    sub1.unsubscribe();
    sub2.unsubscribe();
  }, 1000);
}

// Example 2: Using multiple topics
async function example2() {
  console.log("\n=== Example 2: Multiple Topics ===");

  // Subscribe to order events
  messageBus.subscribe<OrderPlacedEvent>("order.placed", async (event) => {
    console.log(`Processing order ${event.orderId} for user ${event.userId}`);
    console.log(`Total: $${event.total}`);
    // Simulate async processing
    await new Promise((resolve) => setTimeout(resolve, 100));
    console.log(`Order ${event.orderId} processed`);
  });

  // Publish order event
  await messageBus.publish<OrderPlacedEvent>("order.placed", {
    orderId: "ORD-001",
    userId: "123",
    items: ["item1", "item2"],
    total: 99.99,
  });
}

// Example 3: Creating a separate bus instance
function example3() {
  console.log("\n=== Example 3: Separate Bus Instance ===");

  const customBus = new MessageBus();

  customBus.subscribe(
    "notifications",
    (message: { text: string; priority: string }) => {
      console.log(`[${message.priority}] ${message.text}`);
    }
  );

  customBus.publish("notifications", {
    text: "System update available",
    priority: "INFO",
  });
  customBus.publish("notifications", {
    text: "Critical error detected",
    priority: "ERROR",
  });
}

// Example 4: Topic management
function example4() {
  console.log("\n=== Example 4: Topic Management ===");

  messageBus.subscribe("topic1", (msg) => console.log("Topic 1:", msg));
  messageBus.subscribe("topic1", (msg) => console.log("Topic 1 (2):", msg));
  messageBus.subscribe("topic2", (msg) => console.log("Topic 2:", msg));

  console.log("Active topics:", messageBus.getTopics());
  console.log("Topic 1 subscribers:", messageBus.getSubscriberCount("topic1"));
  console.log("Topic 2 subscribers:", messageBus.getSubscriberCount("topic2"));

  messageBus.clearTopic("topic1");
  console.log("After clearing topic1:", messageBus.getTopics());
}

// Run examples
async function main() {
  messageBus.subscribe<TransferOrder>("lieferschein", (msg: TransferOrder) => {
    console.log("Lieferschein1 ins SAP:", msg.header.transferOrderNumber);
    let sql = "inser into where ... values (";
    sql += `'${msg.header.transferOrderNumber}', `;
    sql += `'${msg.delivery?.deliveryNumber}', `;
    sql += `${msg.items.length} )`;
    console.log("SQL:", sql);
  });

  messageBus.subscribe<TransferOrder>("lieferschein", (msg: TransferOrder) => {
    console.log(
      "Lieferschein2 versendet per Emai9l:",
      msg.header.transferOrderNumber
    );
  });

  messageBus.subscribe("rechnung", (msg) => {
    console.log("Rechnug  :", msg);
  });

  console.log("publish message");

  messageBus.publish("lieferschein", transferOrders[0]);
  messageBus.publish("rechnung", { nummer: 5678 });

  // example1();
  // await example2();
  // example3();
  // example4();
}

main().catch(console.error);
