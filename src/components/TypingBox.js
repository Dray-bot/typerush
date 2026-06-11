"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";

export default function TypingBox() {
  const paragraphs = [
  "I keep moving forward even when progress feels slow, uncertain, and harder to measure in real time.",
  "Typing fast demands more than speed, it requires control, rhythm, and the ability to stay consistent under pressure.",
  "Small habits stack quietly over time until they become the difference between average results and real improvement.",
  "Football matches change instantly when pressure builds, forcing players to make decisions with very little time to think.",
  "Naruto trained alone for long periods, pushing through pain, doubt, and isolation while still believing in his path.",
  "Some days feel smooth and predictable, while others test your patience in ways you do not see coming at all.",
  "I try to stay sharp, but distractions keep breaking my focus at random moments, especially when I need clarity most.",
  "Success grows slowly when you repeat effort daily, even when results feel invisible and progress seems delayed.",
  "Coding improves when you stop overthinking every single line and start trusting your ability to solve problems step by step.",
  "Most mistakes happen when speed takes over control, and your attention stops tracking what your hands are doing.",
  "Real Madrid plays under constant pressure, yet still finds ways to stay composed and finish games with strong results.",
  "Your hands move faster when your mind stays calm, but that balance is difficult to maintain during high pressure moments.",
  "Anime stories show struggle, growth, failure, and recovery, all before any character reaches a meaningful level of strength.",
  "Focus drops when you try to manage too many thoughts at the same time, and everything starts competing for attention.",
  "Speed improves when you stop chasing perfection and instead focus on maintaining steady rhythm without unnecessary corrections.",
  "Discipline matters more than motivation when nobody is watching your progress, because consistency is what actually builds skill.",
  "Even simple typing becomes difficult when your attention keeps breaking apart and you lose track of what comes next.",
  "I notice more mistakes when I slow down and become aware of each word, each space, and each pause.",
  "Every second matters when you are typing under pressure, because hesitation can break your flow and ruin accuracy completely.",
  "Practice builds confidence slowly, even when results feel delayed, because improvement often happens before you notice it.",
  "You think faster than your fingers move, and that gap between thought and action is where most errors happen.",
  "Control breaks when you rush through sentences without noticing small details like spacing, punctuation, and timing.",
  "Consistency wins when talent fades and motivation disappears, leaving only discipline to carry you through difficult sessions."
  ];

  // choose initial paragraph once (avoid setState inside useEffect)
  // use lazy state initializer to avoid calling impure Math.random during render
  const [initial] = useState(() => paragraphs[Math.floor(Math.random() * paragraphs.length)]);
  const [text, setText] = useState(initial);
  const [words, setWords] = useState(initial.split(" "));

  const [input, setInput] = useState("");
  const [ready, setReady] = useState(false);
  const [startedOnce, setStartedOnce] = useState(false);
  const [finished, setFinished] = useState(false);

  const [countdown, setCountdown] = useState(3);

  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState(0);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [combo, setCombo] = useState(0);

  const [errorFlash, setErrorFlash] = useState(false);

  const safeSplit = (t) => (t ? t.trim().split(/\s+/) : []);

  function generateSentence() {
    const random =
      paragraphs[Math.floor(Math.random() * paragraphs.length)];

    setText(random);
    setWords(random.split(" "));
  }

  function shakeError() {
    setErrorFlash(true);

    gsap.fromTo(
      ".arena",
      { x: -12 },
      { x: 12, duration: 0.06, repeat: 6, yoyo: true }
    );

    setTimeout(() => setErrorFlash(false), 160);
  }

  function generateSentence() {
    const random =
      paragraphs[Math.floor(Math.random() * paragraphs.length)];

    setText(random);
    setWords(random.split(" "));
  }

  function startGame() {
    setStartedOnce(true);
    setFinished(false);
    setInput("");
    setReady(false);

    let t = 3;
    setCountdown(t);

    const interval = setInterval(() => {
      t -= 1;
      setCountdown(t);

      if (t <= 0) {
        clearInterval(interval);
        setReady(true);
        setStartTime(performance.now());
      }
    }, 800);
  }

  function restartGame() {
    setFinished(false);
    setInput("");
    setCurrentIndex(0);
    setCombo(0);
    setReady(true);

    setStartTime(performance.now());

    generateSentence();
  }

  function handleChange(value) {
    if (!ready) return;

    const isDeleting = value.length < input.length;

    setInput(value);

    const typedWords = safeSplit(value);
    setCurrentIndex(Math.max(typedWords.length - 1, 0));

    const i = value.length - 1;
    if (i < 0) return;

    const expected = text[i];
    const typed = value[i];

    if (!isDeleting) {
      if (typed !== expected) {
        setCombo(0);
        shakeError();
      } else {
        setCombo((c) => c + 1);
      }
    }

    if (value === text) {
      setFinished(true);
      setReady(false);
      setEndTime(performance.now());
    }
  }

  function wpm() {
    if (!startTime || !endTime) return 0;

    const minutes = (endTime - startTime) / 60000;
    if (minutes <= 0) return 0;

    return Math.round(safeSplit(input).length / minutes);
  }

  function accuracy() {
    if (!text.length) return 0;

    let correct = 0;

    for (let i = 0; i < input.length; i++) {
      if (input[i] === text[i]) correct++;
    }

    return Math.round((correct / text.length) * 100);
  }

  function getTimeUsed() {
    if (!startTime || !endTime) return "0s";

    const totalSec = Math.floor((endTime - startTime) / 1000);

    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;

    if (min > 0) return `${min} min ${sec} sec`;

    return `${sec} sec`;
  }

  function renderWords() {
    return words.map((w, i) => {
      let style = "text-gray-400";

      if (i < currentIndex) style = "text-gray-900 font-semibold";
      if (i === currentIndex)
        style = "text-black font-extrabold underline";

      return (
        <span
          key={i}
          className={`mx-1 wrap-break-word ${
            style
          }`}
        >
          {w}
        </span>
      );
    });
  }

  return (
    <div
      className={`arena min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 transition-all duration-150 ${
        errorFlash ? "bg-red-200" : "bg-linear-to-b from-white to-gray-200"
      }`}
    >
      {/* START */}
      {!startedOnce && (
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={startGame}
          className="px-8 sm:px-10 py-3 sm:py-4 bg-black text-white rounded-xl text-base sm:text-lg shadow-lg"
        >
          start
        </motion.button>
      )}

      {/* COUNTDOWN */}
      <AnimatePresence>
        {startedOnce && !ready && !finished && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.4, opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-7xl sm:text-9xl font-extrabold text-black mb-10"
          >
            {countdown > 0 ? countdown : "GO"}
          </motion.div>
        )}
      </AnimatePresence>

      {/* STATS */}
      {ready && (
        <div className="flex flex-wrap gap-3 sm:gap-6 mb-4 text-gray-800 font-semibold text-sm sm:text-base justify-center">
          <div>WPM {wpm()}</div>
          <div>ACC {accuracy()}%</div>
          <div>COMBO {combo}</div>
        </div>
      )}

      {/* TEXT */}
      {ready && (
        <div className="text-center text-xl sm:text-3xl max-w-3xl mb-6 sm:mb-8 leading-[2.2rem] sm:leading-[3.2rem] wrap-break-word px-2 sm:px-4">
          {renderWords()}
        </div>
      )}

      {/* INPUT */}
      {ready && (
        <textarea
          className="w-full max-w-3xl h-32 sm:h-44 p-3 sm:p-5 border-2 rounded-xl text-gray-900 bg-white shadow-md focus:outline-none focus:border-black text-base sm:text-lg"
          value={input}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="start typing..."
        />
      )}

      {/* RESULT */}
      {finished && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mt-10 px-4"
        >
          <h2 className="text-3xl sm:text-4xl text-gray-800 font-extrabold">Done</h2>

          <p className="text-gray-700 mt-2 text-base sm:text-lg">
            WPM {wpm()} · ACC {accuracy()}% · TIME {getTimeUsed()}
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={restartGame}
            className="mt-6 px-8 sm:px-10 py-3 bg-black text-white rounded-xl shadow-lg"
          >
            restart
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}