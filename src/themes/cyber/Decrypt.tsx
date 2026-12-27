import { useEffect, useState } from "react";
/* Scrambled text that resolves left to right */
export default function Decrypt({ text }: { text: string }) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    const id = setInterval(() => {
      n += 0.5;
      setOut([...text].map((c, i) => (i < n || c === " " ? c : "#$%&*+=?01"[Math.floor(Math.random() * 10)])).join(""));
      if (n >= text.length) clearInterval(id);
    }, 40);
    return () => clearInterval(id);
  }, [text]);
  return <><span aria-hidden>{out}</span><span className="sr-only">{text}</span></>;
}
