/**
 * Script for the animated hero terminal. Each `cmd` is typed character by
 * character; each `out` is revealed word by word. `style` is applied to the
 * output line (React inline-style object).
 */
export const terminalPrompt = { user: 'avani@dublin', path: ':~$' };

export const terminalScript = [
  { kind: 'cmd', text: 'whoami' },
  {
    kind: 'out',
    text: 'Avani Bhardwaj, AI Software Engineer',
    style: { color: '#c7c1da', padding: '4px 0 14px' },
  },
  { kind: 'cmd', text: 'cat intro.txt' },
  {
    kind: 'out',
    text: 'I’m an AI engineer who enjoys turning cutting-edge AI into practical products. With a software engineering mindset, I build scalable, reliable systems for real-world use.',
    style: { color: '#c7c1da', padding: '4px 0 14px', lineHeight: '1.75', maxWidth: '60ch' },
  },
  { kind: 'cmd', text: 'cat focus.txt' },
  {
    kind: 'out',
    text: 'AI Systems Engineering, GenAI Applications, Scalable systems',
    style: { color: '#c79cf0', padding: '4px 0 0' },
  },
];

/** Timing (ms) for the typewriter. */
export const terminalTiming = {
  perChar: 100,
  afterCommand: 140,
  perWord: 1,
  afterOutput: 120,
};

/** Text typed in the footer prompt once it scrolls into view. */
export const footerMessage = 'thanks for scrolling';
