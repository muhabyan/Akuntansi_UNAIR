import { useEffect, useRef, useState } from 'react';

const subjects = ['Akuntansi', 'Perpajakan', 'Audit', 'Keuangan'];

export default function EntranceTitle({ paused }: { paused: boolean }) {
  const [typed, setTyped] = useState(subjects[0]);
  const cursor = useRef({ index: 0, visible: subjects[0].length, deleting: true });

  useEffect(() => {
    if (paused) return;
    let timer = 0;
    const current = cursor.current;

    function step() {
      const word = subjects[current.index];
      current.visible += current.deleting ? -1 : 1;
      setTyped(word.slice(0, current.visible));
      let delay = current.deleting ? 45 : 82;
      if (current.visible === 0) {
        current.index = (current.index + 1) % subjects.length;
        current.deleting = false;
        delay = 150;
      } else if (current.visible === word.length) {
        current.deleting = true;
        delay = 2300;
      }
      timer = window.setTimeout(step, delay);
    }

    function sync() {
      window.clearTimeout(timer);
      if (!document.hidden) {
        const complete = current.visible === subjects[current.index].length;
        timer = window.setTimeout(step, complete ? 2200 : 90);
      }
    }

    sync();
    document.addEventListener('visibilitychange', sync);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [paused]);

  return <h1 id="ah-entrance-title" aria-label="Tingkatkan Pemahaman Akuntansi Anda.">
    <span aria-hidden="true">Tingkatkan Pemahaman</span>
    <span className="ah-subject-line" aria-hidden="true">
      <span className="ah-typed-word">{typed}</span><span>Anda.</span>
    </span>
  </h1>;
}
