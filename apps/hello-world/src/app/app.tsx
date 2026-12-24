import { useState } from 'react';
import { Button } from '@org/ui';
import styles from './app.module.css';

export function App() {
  const [count, setCount] = useState(0);

  return (
    <main className={styles.app}>
      <h1>Hello World</h1>
      <Button onClick={() => setCount(count + 1)}>Clicked {count} times</Button>
    </main>
  );
}

export default App;
