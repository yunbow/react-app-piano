import { PianoGame } from './features/piano-game/PianoGame';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.app}>
      <PianoGame />
    </div>
  );
}

export default App;