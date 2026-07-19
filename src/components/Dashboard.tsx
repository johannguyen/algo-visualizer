import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import styles from "./Dashboard.module.css";

type Category = {
  name: string;
  description: string;
  count: string;
  path: string;
  tone: "coral" | "violet" | "mint";
  icon: "blocks" | "tree" | "spark";
};

const categories: Category[] = [
  {
    name: "Data structures",
    description: "Build intuition for how data is stored, shaped, and retrieved.",
    count: "14 visualizers",
    path: "/stack",
    tone: "coral",
    icon: "blocks",
  },
  {
    name: "Algorithms",
    description: "Step through sorting and see every comparison, swap, and pass.",
    count: "6 visualizers",
    path: "/sorting",
    tone: "violet",
    icon: "spark",
  },
  {
    name: "Graph thinking",
    description: "Explore connections, traversal, and the logic behind a network.",
    count: "Coming soon",
    path: "/graph",
    tone: "mint",
    icon: "tree",
  },
];

function Mark() {
  return (
    <span className={styles.mark} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

function CategoryIcon({ type }: { type: Category["icon"] }) {
  if (type === "blocks") {
    return <span className={`${styles.categoryIcon} ${styles.blocks}`} aria-hidden="true"><i /><i /><i /></span>;
  }
  if (type === "tree") {
    return <span className={`${styles.categoryIcon} ${styles.tree}`} aria-hidden="true"><i /><i /><i /></span>;
  }
  return <span className={`${styles.categoryIcon} ${styles.spark}`} aria-hidden="true">✦</span>;
}

function Arrow() {
  return <span className={styles.arrow} aria-hidden="true">→</span>;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("Everything");
  const [values, setValues] = useState([42, 74, 28, 91, 57, 36, 68]);
  const [isPlaying, setIsPlaying] = useState(true);
  const filters = ["Everything", "Structures", "Algorithms"];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setValues((current) => {
        const next = [...current];
        const lowIndex = next.findIndex((value, index) => index < next.length - 1 && value > next[index + 1]);
        if (lowIndex === -1) return [42, 74, 28, 91, 57, 36, 68];
        [next[lowIndex], next[lowIndex + 1]] = [next[lowIndex + 1], next[lowIndex]];
        return next;
      });
    }, 720);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const visibleCategories = categories.filter((category) =>
    activeCategory === "Everything" ||
    (activeCategory === "Structures" && category.name !== "Algorithms") ||
    (activeCategory === "Algorithms" && category.name === "Algorithms"),
  );

  return (
    <main className={styles.page}>
      <div className={styles.orbOne} />
      <div className={styles.orbTwo} />
      <nav className={styles.nav} aria-label="Main navigation">
        <button className={styles.brand} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <Mark />
          <span>Algo<span>atlas</span></span>
        </button>
        <div className={styles.navLinks}>
          <a href="#explore">Explore</a>
          <a href="#how-it-works">How it works</a>
          <button className={styles.navCta} onClick={() => navigate("/sorting")}>Start learning <Arrow /></button>
        </div>
      </nav>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <motion.p
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span /> Learn by doing
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            See the <em>logic</em><br />behind every line.
          </motion.h1>
          <motion.p
            className={styles.heroText}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
          >
            An interactive playground for mastering the building blocks of computer science—one satisfying animation at a time.
          </motion.p>
          <motion.div className={styles.heroActions} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.24 }}>
            <button className={styles.primaryButton} onClick={() => navigate("/sorting")}>Explore visualizers <Arrow /></button>
            <a className={styles.textButton} href="#how-it-works"><span className={styles.play}>▶</span> See how it works</a>
          </motion.div>
          <div className={styles.socialProof}>
            <div className={styles.avatarStack} aria-hidden="true"><span>J</span><span>M</span><span>A</span></div>
            <p><strong>20+ concepts</strong> made tangible<br />for curious minds</p>
          </div>
        </div>

        <motion.div className={styles.demoShell} initial={{ opacity: 0, scale: 0.94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.18 }}>
          <div className={styles.windowDots}><i /><i /><i /></div>
          <div className={styles.demoHeader}>
            <div><span className={styles.liveDot} /> Live visualizer</div>
            <button onClick={() => setIsPlaying((playing) => !playing)} aria-label={isPlaying ? "Pause animation" : "Play animation"}>{isPlaying ? "Ⅱ" : "▶"}</button>
          </div>
          <div className={styles.demoBody}>
            <div className={styles.demoTitle}><span>Bubble sort</span><small>Pass 3 of 6</small></div>
            <div className={styles.barChart} aria-label="Animated sorting visualizer">
              {values.map((value, index) => <motion.div key={`${value}-${index}`} className={`${styles.bar} ${index === 3 || index === 4 ? styles.activeBar : ""}`} layout transition={{ type: "spring", stiffness: 280, damping: 24 }} style={{ height: `${value}%` }}><span>{value}</span></motion.div>)}
            </div>
            <div className={styles.demoStats}><span><i className={styles.statCoral} /> Comparing <b>57</b> &amp; <b>68</b></span><span>Swaps <b>04</b></span></div>
          </div>
          <div className={styles.codeLine}><span>01</span><code>if <b>array[j]</b> &gt; array[j + 1]</code></div>
          <div className={styles.floatingTag}><span>✦</span> Aha! They're in order.</div>
        </motion.div>
      </section>

      <section className={styles.explore} id="explore">
        <div className={styles.sectionIntro}>
          <div><p className={styles.eyebrow}><span /> Find your next idea</p><h2>What will you <em>unpack?</em></h2></div>
          <div className={styles.filters} role="group" aria-label="Visualizer category">
            {filters.map((filter) => <button key={filter} className={activeCategory === filter ? styles.selected : ""} onClick={() => setActiveCategory(filter)}>{filter}</button>)}
          </div>
        </div>
        <div className={styles.categoryGrid}>
          {visibleCategories.map((category, index) => (
            <motion.button key={category.name} className={`${styles.categoryCard} ${styles[category.tone]}`} onClick={() => navigate(category.path)} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ delay: index * 0.08 }} whileHover={{ y: -7 }}>
              <CategoryIcon type={category.icon} />
              <span className={styles.cardArrow}><Arrow /></span>
              <span className={styles.cardName}>{category.name}</span>
              <span className={styles.cardDescription}>{category.description}</span>
              <span className={styles.cardCount}>{category.count}</span>
            </motion.button>
          ))}
        </div>
      </section>

      <section className={styles.method} id="how-it-works">
        <p className={styles.eyebrow}><span /> Built for the lightbulb moment</p>
        <h2>Less memorizing. More <em>“oh, I get it.”</em></h2>
        <div className={styles.steps}>
          <div><b>01</b><h3>Pick a concept</h3><p>Start anywhere your curiosity leads.</p></div>
          <div><b>02</b><h3>Make it move</h3><p>Control each operation and watch it unfold.</p></div>
          <div><b>03</b><h3>Connect the dots</h3><p>Turn abstract rules into a mental model.</p></div>
        </div>
      </section>

      <footer className={styles.footer}><span><Mark /> Algoatlas</span><p>Made for the delight of understanding.</p><button onClick={() => navigate("/stack")}>Begin exploring <Arrow /></button></footer>
    </main>
  );
}
