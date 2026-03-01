import { createContext, useState } from "react";

export const SentenceContext = createContext();

export function SentenceProvider({ children }) {
  const [sentence, setSentence] = useState([]);

  function addWord(word) {
    setSentence((prev) => [...prev, word]);
  }

  function removeLastWord() {
    setSentence((prev) => prev.slice(0, -1));
  }

  function clearSentence() {
    setSentence([]);
  }

  return (
    <SentenceContext.Provider
      value={{
        sentence,
        addWord,
        removeLastWord,
        clearSentence,
      }}
    >
      {children}
    </SentenceContext.Provider>
  );
}