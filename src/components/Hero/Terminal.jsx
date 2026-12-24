import { useEffect, useState } from 'react';
import { terminalPrompt, terminalScript, terminalTiming as timing } from '../../data/terminal';
import WindowChrome from '../common/WindowChrome';
import styles from './Terminal.module.css';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function Prompt() {
  return (
    <>
      <span className={styles.user}>{terminalPrompt.user}</span>
      <span className={styles.path}>{terminalPrompt.path}</span>{' '}
    </>
  );
}

const Caret = () => <span className={styles.caret}></span>;

/**
 * Hero terminal that "types" the script from data/terminal.js on every load.
 * lines: { kind: 'cmd', text, typing } | { kind: 'out', text, style } | { kind: 'rest' }
 */
export default function Terminal() {
  const [lines, setLines] = useState([]);

  useEffect(() => {
    let cancelled = false;
    const setLast = (line) => setLines((prev) => [...prev.slice(0, -1), line]);
    const push = (line) => setLines((prev) => [...prev, line]);

    (async () => {
      setLines([]);
      for (const step of terminalScript) {
        if (cancelled) return;
        if (step.kind === 'cmd') {
          push({ kind: 'cmd', text: '', typing: true });
          for (let i = 0; i <= step.text.length; i++) {
            if (cancelled) return;
            setLast({ kind: 'cmd', text: step.text.slice(0, i), typing: true });
            await sleep(timing.perChar);
          }
          // drop caret; the next output/command will carry it
          setLast({ kind: 'cmd', text: step.text, typing: false });
          await sleep(timing.afterCommand);
        } else {
          push({ kind: 'out', text: '', style: step.style });
          // reveal output quickly, word by word for a snappy "flash"
          const words = step.text.split(' ');
          for (let i = 1; i <= words.length; i++) {
            if (cancelled) return;
            setLast({ kind: 'out', text: words.slice(0, i).join(' '), style: step.style });
            await sleep(timing.perWord);
          }
          await sleep(timing.afterOutput);
        }
      }
      // leave a resting blinking caret on the final prompt line
      if (!cancelled) push({ kind: 'rest' });
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className={styles.window}>
      <WindowChrome title="avani@portfolio: ~" padding="12px 16px" titleColor="#8a849c" />
      <div className={styles.body}>
        {lines.map((line, i) => {
          if (line.kind === 'out') {
            return (
              <div key={i} style={line.style}>
                {line.text}
              </div>
            );
          }
          return (
            <div key={i}>
              <Prompt />
              {line.kind === 'cmd' && <span className={styles.command}>{line.text}</span>}
              {(line.kind === 'rest' || line.typing) && <Caret />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
