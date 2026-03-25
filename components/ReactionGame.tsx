'use client';

import { useEffect, useRef, useState } from 'react';

type GameStatus = 'waiting' | 'ready' | 'result' | 'tooSoon';

export function ReactionGame() {
  const [status, setStatus] = useState<GameStatus>('waiting');
  const [reactionTime, setReactionTime] = useState<number | null>(null);

  const timeoutIdRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const startRound = () => {
    setStatus('waiting');
    setReactionTime(null);
    startTimeRef.current = null;

    const randomDelay = Math.floor(Math.random() * 3000) + 2000;

    timeoutIdRef.current = window.setTimeout(() => {
      startTimeRef.current = performance.now();
      setStatus('ready');
    }, randomDelay);
  };

  const clearRoundTimer = () => {
    if (timeoutIdRef.current !== null) {
      window.clearTimeout(timeoutIdRef.current);
      timeoutIdRef.current = null;
    }
  };

  useEffect(() => {
    startRound();

    return () => {
      clearRoundTimer();
    };
  }, []);

  const handleGameAreaClick = () => {
    if (status === 'waiting') {
      clearRoundTimer();
      setStatus('tooSoon');
      return;
    }

    if (status === 'ready' && startTimeRef.current !== null) {
      const measuredTime = Math.round(performance.now() - startTimeRef.current);
      setReactionTime(measuredTime);
      setStatus('result');
      return;
    }
  };

  const getMainMessage = () => {
    if (status === 'waiting') return '準備してください…（色が変わったらクリック）';
    if (status === 'ready') return 'クリック！';
    if (status === 'tooSoon') return 'フライングです！ 早すぎました。';
    return '結果';
  };

  return (
    <section className="game-card">
      <h1>反射神経ゲーム</h1>
      <p className="description">
        ランダムなタイミングで「クリック！」が表示されます。表示後にできるだけ早くクリックしましょう。
      </p>

      <button
        type="button"
        className={`game-area game-area--${status}`}
        onClick={handleGameAreaClick}
      >
        <span>{getMainMessage()}</span>
      </button>

      {status === 'result' && reactionTime !== null && (
        <p className="result">あなたの反応時間：{reactionTime} ms</p>
      )}

      {status === 'tooSoon' && (
        <p className="result result--error">
          クリックが早すぎました。リセットしてもう一度挑戦しましょう。
        </p>
      )}

      <button type="button" className="reset-button" onClick={startRound}>
        リセット
      </button>
    </section>
  );
}
