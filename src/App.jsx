import { useState } from 'react';
import CategoryPicker from './components/CategoryPicker.jsx';
import Round from './components/Round.jsx';
import { categories } from './data/categories.js';

export default function App() {
  const [category, setCategory] = useState(null);

  if (category) {
    return <Round category={category} onExit={() => setCategory(null)} />;
  }
  return <CategoryPicker categories={categories} onSelect={setCategory} />;
}
