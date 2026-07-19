// src/structures/Queue.ts
export class Queue<T> {
  private items: T[] = [];
  private front = 0;

  enqueue(item: T) {
    this.items.push(item);
  }

  dequeue(): T | undefined {
    if (this.front >= this.items.length) return undefined;
    const item = this.items[this.front++];
    // Keep dequeue O(1) while periodically releasing unused storage.
    if (this.front > 32 && this.front * 2 >= this.items.length) {
      this.items = this.items.slice(this.front);
      this.front = 0;
    }
    return item;
  }

  peek(): T | undefined {
    return this.items[this.front];
  }

  getItems(): T[] {
    return this.items.slice(this.front);
  }

  size(): number {
    return this.items.length - this.front;
  }
}
