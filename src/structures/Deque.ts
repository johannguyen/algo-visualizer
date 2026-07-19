// src/structures/Deque.ts
export class Deque<T> {
  private items = new Map<number, T>();
  private first = 0;
  private last = -1;

  addFront(value: T): void {
    this.items.set(--this.first, value);
  }

  addBack(value: T): void {
    this.items.set(++this.last, value);
  }

  removeFront(): T | undefined {
    if (this.isEmpty()) return undefined;
    const value = this.items.get(this.first);
    this.items.delete(this.first++);
    return value;
  }

  removeBack(): T | undefined {
    if (this.isEmpty()) return undefined;
    const value = this.items.get(this.last);
    this.items.delete(this.last--);
    return value;
  }

  peekFront(): T | undefined {
    return this.items.get(this.first);
  }

  peekBack(): T | undefined {
    return this.items.get(this.last);
  }

  isEmpty(): boolean {
    return this.items.size === 0;
  }

  clear(): void {
    this.items.clear();
    this.first = 0;
    this.last = -1;
  }

  toArray(): T[] {
    const values: T[] = [];
    for (let index = this.first; index <= this.last; index++) {
      const value = this.items.get(index);
      if (value !== undefined) values.push(value);
    }
    return values;
  }
}
