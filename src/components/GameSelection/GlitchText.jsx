import { useEffect, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*X";

export function GlitchText({ text }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let iterations = 0;
    const interval = setInterval(() => {
      setDisplay((old) =>
        text
          .split("")
          .map((letter, index) => {
            if (index < iterations) return text[index];
            if (letter === " ") return " ";
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      
      // Stop condition
      if (iterations >= text.length) {
        clearInterval(interval);
      }
      
      // Speed of letter reveal
      iterations += 1/2; 
    }, 30);

    return () => clearInterval(interval);
  }, [text]);

  return <span>{display}</span>;
}
