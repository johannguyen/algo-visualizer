import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./AlgorithmPlayground.module.css";

type Lesson = "searching" | "dynamic" | "backtracking" | "greedy" | "divide-and-conquer";
type Step = { title: string; description: string; active?: number[]; range?: [number, number]; values?: number[]; board?: string[]; coins?: number[] };

const config: Record<Lesson, { title: string; eyebrow: string; use: string }> = {
  searching: { title: "Binary Search", eyebrow: "Searching algorithms", use: "Find a record in a sorted catalog without checking every item." },
  dynamic: { title: "Fibonacci with Memoization", eyebrow: "Dynamic programming", use: "Reuse solved subproblems, as in pricing, scheduling, and route planning." },
  backtracking: { title: "4-Queens", eyebrow: "Backtracking", use: "Try a choice, detect conflicts, then undo it—useful for configuration and constraint puzzles." },
  greedy: { title: "Coin Change", eyebrow: "Greedy algorithms", use: "Choose the best available local option, as in canonical cash denominations." },
  "divide-and-conquer": { title: "Find the Maximum", eyebrow: "Divide & conquer", use: "Split work into independent pieces and combine the answers." },
};

function binarySearchSteps(): Step[] {
  const values = [4, 8, 15, 16, 23, 42, 57]; const target = 23; const steps: Step[] = [];
  let low = 0; let high = values.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    steps.push({ title: `Check middle index ${mid}`, description: `${values[mid]} ${values[mid] === target ? "equals" : values[mid] < target ? "is smaller than" : "is larger than"} ${target}.`, active: [mid], range: [low, high], values });
    if (values[mid] === target) break;
    if (values[mid] < target) low = mid + 1; else high = mid - 1;
  }
  steps.push({ title: "Target found", description: "23 is at index 4 after checking only two values.", active: [4], range: [4, 4], values });
  return steps;
}

function fibonacciSteps(): Step[] {
  const values = [0, 1]; const steps: Step[] = [{ title: "Seed the memo table", description: "Store the two base cases: fib(0) = 0 and fib(1) = 1.", values: [...values] }];
  for (let index = 2; index <= 8; index++) { values[index] = values[index - 1] + values[index - 2]; steps.push({ title: `Solve fib(${index}) once`, description: `Read fib(${index - 1}) and fib(${index - 2}) from memory, then store ${values[index]}.`, active: [index], values: [...values] }); }
  return steps;
}

function queenSteps(): Step[] {
  const board = Array.from({ length: 4 }, () => ".".repeat(4)); const steps: Step[] = [];
  const safe = (row: number, column: number) => board.every((line, r) => { const c = line.indexOf("Q"); return c === -1 || (c !== column && Math.abs(r - row) !== Math.abs(c - column)); });
  const place = (row: number): boolean => {
    if (row === 4) return true;
    for (let column = 0; column < 4; column++) {
      if (!safe(row, column)) continue;
      board[row] = `${".".repeat(column)}Q${".".repeat(3 - column)}`;
      steps.push({ title: `Try row ${row + 1}, column ${column + 1}`, description: "This position is safe, so place a queen and continue.", board: [...board] });
      if (place(row + 1)) return true;
      board[row] = ".".repeat(4);
      steps.push({ title: "Backtrack", description: "No safe continuation exists below this queen, so remove it and try the next column.", board: [...board] });
    }
    return false;
  };
  place(0); steps.push({ title: "Solution", description: "All queens are placed without sharing a row, column, or diagonal.", board: [...board] });
  return steps;
}

function coinSteps(): Step[] {
  const denominations = [25, 10, 5, 1]; let remaining = 63; const coins: number[] = []; const steps: Step[] = [];
  for (const coin of denominations) while (remaining >= coin) { remaining -= coin; coins.push(coin); steps.push({ title: `Take a ${coin}¢ coin`, description: `${coin}¢ is the largest coin that does not exceed the remaining ${remaining + coin}¢. ${remaining}¢ remains.`, coins: [...coins] }); }
  steps.push({ title: "Exact change", description: `63¢ uses ${coins.length} coins: ${coins.join(", ")}¢.`, coins }); return steps;
}

function maxSteps(): Step[] {
  const values = [13, -3, 25, 8, 4, 9]; const steps: Step[] = [];
  const solve = (left: number, right: number): number => {
    if (left === right) { steps.push({ title: `Base case: ${values[left]}`, description: "A one-value range is already solved.", active: [left], range: [left, right], values }); return values[left]; }
    const middle = Math.floor((left + right) / 2); steps.push({ title: `Split [${left}…${right}]`, description: `Divide at index ${middle}; solve each half independently.`, range: [left, right], values });
    const a = solve(left, middle); const b = solve(middle + 1, right); const answer = Math.max(a, b);
    steps.push({ title: `Combine ${a} and ${b}`, description: `Keep the larger result: ${answer}.`, range: [left, right], values }); return answer;
  };
  solve(0, values.length - 1); return steps;
}

function getSteps(lesson: Lesson): Step[] {
  if (lesson === "searching") return binarySearchSteps(); if (lesson === "dynamic") return fibonacciSteps(); if (lesson === "backtracking") return queenSteps(); if (lesson === "greedy") return coinSteps(); return maxSteps();
}

export default function AlgorithmPlayground({ lesson }: { lesson: Lesson }) {
  const steps = useMemo(() => getSteps(lesson), [lesson]); const [step, setStep] = useState(0); const current = steps[step]; const details = config[lesson];
  return <main className={styles.page}>
    <Link to="/" className={styles.back}>← Back to Algorithm Atlas</Link>
    <p className={styles.eyebrow}>{details.eyebrow}</p><h1>{details.title}</h1><p className={styles.lede}>{details.use}</p>
    <section className={styles.panel}>
      <div className={styles.visual}>
        {current.board ? <div className={styles.board}>{current.board.map((row, rowIndex) => row.split("").map((cell, columnIndex) => <span key={`${rowIndex}-${columnIndex}`} className={cell === "Q" ? styles.queen : ""}>{cell === "Q" ? "♛" : ""}</span>))}</div> : current.coins ? <div className={styles.coins}>{current.coins.map((coin, index) => <span key={`${coin}-${index}`}>{coin}¢</span>)}{!current.coins.length && <small>Start with 63¢</small>}</div> : <div className={styles.values}>{(current.values ?? []).map((value, index) => <span key={index} className={`${current.active?.includes(index) ? styles.active : ""} ${current.range && index >= current.range[0] && index <= current.range[1] ? styles.inRange : ""}`}>{value}<small>{index}</small></span>)}</div>}
      </div>
      <div className={styles.narration}><span>Step {step + 1} / {steps.length}</span><h2>{current.title}</h2><p>{current.description}</p></div>
      <div className={styles.controls}><button onClick={() => setStep(0)} disabled={step === 0}>Reset</button><button onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>← Previous</button><button className={styles.next} onClick={() => setStep((value) => Math.min(steps.length - 1, value + 1))} disabled={step === steps.length - 1}>Next step →</button></div>
    </section>
  </main>;
}
