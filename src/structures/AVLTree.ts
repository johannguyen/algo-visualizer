// AVLTree.ts

export class AVLNode<T> {
  public value: T;
  public left: AVLNode<T> | null = null;
  public right: AVLNode<T> | null = null;
  public height: number = 1;

  constructor(value: T) {
    this.value = value;
  }
}

export interface AVLStep<T> {
  description: string;
  tree: AVLNode<T> | null;
}

export class AVLTree<T> {
  public root: AVLNode<T> | null = null;
  private comparator: (a: T, b: T) => number;
  private steps: AVLStep<T>[] = [];

  constructor(comparator: (a: T, b: T) => number) {
    this.comparator = comparator;
  }

  public insert(value: T): void {
    this.steps = [];
    this.root = this.insertRecursive(this.root, value);
    this.recordStep("Balanced tree after insertion.");
  }

  public clear(): void {
    this.root = null;
    this.steps = [];
  }

  public getSteps(): AVLStep<T>[] {
    return this.steps;
  }

  public searchPath(target: T): AVLNode<T>[] {
    const path: AVLNode<T>[] = [];
    let current = this.root;

    while (current !== null) {
      path.push(current);
      const cmp = this.comparator(target, current.value);
      if (cmp === 0) break;
      current = cmp < 0 ? current.left : current.right;
    }

    return path;
  }

  private insertRecursive(node: AVLNode<T> | null, value: T): AVLNode<T> {
    if (node === null) {
      const newNode = new AVLNode(value);
      this.recordStep(`Insert ${String(value)} as a leaf.`);
      return newNode;
    }

    const comparison = this.comparator(value, node.value);

    if (comparison < 0) {
      this.recordStep(`Compare ${String(value)} with ${String(node.value)}: go left.`);
      node.left = this.insertRecursive(node.left, value);
    } else if (comparison > 0) {
      this.recordStep(`Compare ${String(value)} with ${String(node.value)}: go right.`);
      node.right = this.insertRecursive(node.right, value);
    } else {
      this.recordStep(`Duplicate ${String(value)} ignored; AVL trees keep unique values.`);
      return node; // Duplicate
    }

    node.height =
      1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
    const balance = this.getBalanceFactor(node);

    if (balance > 1 && this.comparator(value, node.left!.value) < 0) {
      this.recordStep(`Left-left imbalance at ${String(node.value)} (balance ${balance}). Rotate right.`);
      return this.rotateRight(node);
    }

    if (balance < -1 && this.comparator(value, node.right!.value) > 0) {
      this.recordStep(`Right-right imbalance at ${String(node.value)} (balance ${balance}). Rotate left.`);
      return this.rotateLeft(node);
    }

    if (balance > 1 && this.comparator(value, node.left!.value) > 0) {
      this.recordStep(`Left-right imbalance at ${String(node.value)} (balance ${balance}). Rotate left, then right.`);
      node.left = this.rotateLeft(node.left!);
      return this.rotateRight(node);
    }

    if (balance < -1 && this.comparator(value, node.right!.value) < 0) {
      this.recordStep(`Right-left imbalance at ${String(node.value)} (balance ${balance}). Rotate right, then left.`);
      node.right = this.rotateRight(node.right!);
      return this.rotateLeft(node);
    }

    return node;
  }

  private getHeight(node: AVLNode<T> | null): number {
    return node ? node.height : 0;
  }

  private getBalanceFactor(node: AVLNode<T>): number {
    return this.getHeight(node.left) - this.getHeight(node.right);
  }

  private rotateLeft(z: AVLNode<T>): AVLNode<T> {
    const y = z.right!;
    const T2 = y.left;

    y.left = z;
    z.right = T2;

    z.height = Math.max(this.getHeight(z.left), this.getHeight(z.right)) + 1;
    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;

    this.recordStep(`Left rotation complete: ${String(y.value)} is now above ${String(z.value)}.`);
    return y;
  }

  private rotateRight(z: AVLNode<T>): AVLNode<T> {
    const y = z.left!;
    const T3 = y.right;

    y.right = z;
    z.left = T3;

    z.height = Math.max(this.getHeight(z.left), this.getHeight(z.right)) + 1;
    y.height = Math.max(this.getHeight(y.left), this.getHeight(y.right)) + 1;

    this.recordStep(`Right rotation complete: ${String(y.value)} is now above ${String(z.value)}.`);
    return y;
  }

  private recordStep(description: string): void {
    const clone = (node: AVLNode<T> | null): AVLNode<T> | null => {
      if (!node) return null;
      const copy = new AVLNode(node.value);
      copy.height = node.height;
      copy.left = clone(node.left);
      copy.right = clone(node.right);
      return copy;
    };
    this.steps.push({ description, tree: clone(this.root) });
  }
}
