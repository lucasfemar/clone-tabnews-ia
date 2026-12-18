"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Carrega react-confetti sob demanda, fora do bundle inicial.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confetti() {
  const [size, setSize] = useState(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;

    // Quem prefere menos movimento não recebe a animação nem baixa o chunk:
    // sem `size`, o componente segue renderizando null.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        setSize({ width: window.innerWidth, height: window.innerHeight }),
      );
    };
    update();
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", update);
    };
  }, [done]);

  // Ao terminar, desmonta: libera o canvas da tela inteira e o listener de resize.
  if (done || !size) return null;

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      numberOfPieces={300}
      recycle={false}
      onConfettiComplete={() => setDone(true)}
    />
  );
}
