import { Routes, Route } from "react-router-dom";
import StackVisualizer from "./dataStructures/StackVisualizer";
import Dashboard from "./components/Dashboard";
import QueueVisualizer from "./dataStructures/QueueVisualizer";
import LinkedListVisualizer from "./dataStructures/LinkedListVisualizer";
import DoublyLinkedListVisualizer from "./dataStructures/DoubleLinkedListVisualizer";
import DequeVisualizer from "./dataStructures/DequeVisualizer";
import HashMapVisualizer from "./dataStructures/HashMapVisualizer";
import SetVisualizer from "./dataStructures/SetVisualizer";
import BinaryTreeVisualizer from "./dataStructures/BinaryTreeVisualizer";
import BSTVisualizer from "./dataStructures/BSTVisualizer";
import AVLTreeVisualizer from "./dataStructures/AVLTreeVisualizer";
import RedBlackTreeVisualizer from "./dataStructures/RedBlackTreeVisualizer";
import HeapVisualizer from "./dataStructures/HeapVisualizer";
import GraphVisualizer from "./dataStructures/GraphVisualizer";
import HashTableVisualizer from "./dataStructures/HashTableVisualizer";
import SortingVisualizer from "./dataStructures/SortingVisualizer";
import AlgorithmPlayground from "./components/AlgorithmPlayground";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/stack" element={<StackVisualizer />} />
      <Route path="/queue" element={<QueueVisualizer />} />
      <Route path="/linked-list" element={<LinkedListVisualizer />} />
      <Route path="/deque" element={<DequeVisualizer />} />
      <Route
        path="/doubly-linked-list"
        element={<DoublyLinkedListVisualizer />}
      />
      <Route path="/hashmap" element={<HashMapVisualizer />} />
      <Route path="/set" element={<SetVisualizer />} />
      <Route path="/binary-tree" element={<BinaryTreeVisualizer />} />
      <Route path="/binary-search-tree" element={<BSTVisualizer />} />
      <Route path="/avl-tree" element={<AVLTreeVisualizer />} />
      <Route path="/red-black-tree" element={<RedBlackTreeVisualizer />} />
      <Route path="/heap" element={<HeapVisualizer />} />
      <Route path="/graph" element={<GraphVisualizer />} />
      <Route path="/hash-table" element={<HashTableVisualizer />} />
      <Route path="/sorting" element={<SortingVisualizer />} />
      <Route path="/searching" element={<AlgorithmPlayground lesson="searching" />} />
      <Route path="/dynamic-programming" element={<AlgorithmPlayground lesson="dynamic" />} />
      <Route path="/backtracking" element={<AlgorithmPlayground lesson="backtracking" />} />
      <Route path="/greedy" element={<AlgorithmPlayground lesson="greedy" />} />
      <Route path="/divide-and-conquer" element={<AlgorithmPlayground lesson="divide-and-conquer" />} />
    </Routes>
  );
}

export default App;
