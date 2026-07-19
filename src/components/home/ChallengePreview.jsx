import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Check, X, Loader2, RotateCcw, Sparkles } from "lucide-react";

const PROBLEM = {
  title: "Valid Parentheses",
  difficulty: "Medium",
  xp: 200,
  description:
    "Given a string s containing just '(', ')', '{', '}', '[' and ']', determine if the input string is valid. Open brackets must close in the correct order.",
  starter: `const stack = [];
const pairs = { ')': '(', ']': '[', '}': '{' };
for (const c of s) {
  if (pairs[c]) {
    if (stack.pop() !== pairs[c]) return false;
  } else {
    stack.push(c);
  }
}
return stack.length === 0;`,
  tests: [
    { input: "()", expected: true, label: "simple pair" },
    { input: "()[]{}", expected: true, label: "multiple types" },
    { input: "(]", expected: false, label: "mismatched" },
    { input: "([)]", expected: false, label: "wrong order" },
    { input: "{[]}", expected: true, label: "nested" },
    { input: "", expected: true, label: "empty string" },
  ],
};

export default function ChallengePreview() {
  const [code, setCode] = useState(PROBLEM.starter);
  const [results, setResults] = useState(null);
  const [running, setRunning] = useState(false);

  const run = () => {
    setRunning(true);
    setResults(null);
    setTimeout(() => {
      try {
        const fn = new Function("s", code);
        const testResults = PROBLEM.tests.map((t) => {
          try {
            const got = fn(t.input);
            return { ...t, got, pass: got === t.expected };
          } catch (e) {
            return { ...t, got: "Error", pass: false, error: e.message };
          }
        });
        setResults(testResults);
      } catch (e) {
        setResults([{ allFail: true, error: e.message, pass: false }]);
      }
      setRunning(false);
    }, 500);
  };

  const reset = () => {
    setCode(PROBLEM.starter);
    setResults(null);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const ta = e.target;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const newCode = code.substring(0, start) + "  " + code.substring(end);
      setCode(newCode);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 2;
      });
    }
  };

  const hasResults = results && !results[0]?.allFail;
  const allPass = hasResults && results.every((r) => r.pass);
  const passedCount = hasResults ? results.filter((r) => r.pass).length : 0;

  return (
    <div className="relative w-full h-full overflow-hidden rounded-xl flex flex-col bg-surface-1">
      {/* Header bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.05] flex-shrink-0">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
        </div>
        <span className="ml-2 text-xs font-mono text-white/30">challenge_0142.js</span>
        <span className="ml-auto text-[10px] font-mono px-1.5 py-0.5 bg-amber-500/15 text-amber-400 rounded">
          {PROBLEM.difficulty} · {PROBLEM.xp} XP
        </span>
      </div>

      {/* Problem description */}
      <div className="px-4 py-2.5 border-b border-white/[0.04] flex-shrink-0">
        <h3 className="font-display font-semibold text-sm text-white mb-1">{PROBLEM.title}</h3>
        <p className="text-[11px] text-white/35 leading-relaxed">{PROBLEM.description}</p>
      </div>

      {/* Code editor */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="px-4 pt-2 font-mono text-xs flex-shrink-0">
          <span className="text-blue-400">function</span> <span className="text-white">isValid</span>
          <span className="text-white/50">(s) {"{"}</span>
        </div>
        <div className="flex-1 px-4 py-1.5 min-h-0">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            className="w-full h-full bg-surface-2 font-mono text-xs text-white/70 resize-none outline-none border border-white/[0.06] rounded-lg p-2.5 leading-5 focus:border-red/30 transition-colors"
          />
        </div>
        <div className="px-4 pb-1 font-mono text-xs text-white/50 flex-shrink-0">{"}"}</div>
      </div>

      {/* Pre-run hint */}
      {!results && !running && (
        <div className="px-4 py-2 border-t border-white/[0.05] flex items-center gap-2">
          <motion.div
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 rounded-full bg-red"
          />
          <span className="text-[10px] font-mono text-white/30">Click Run to test your solution →</span>
        </div>
      )}

      {/* Results */}
      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/[0.05] flex-shrink-0"
          >
            <div className="px-4 py-2">
              {results[0]?.allFail ? (
                <div className="flex items-center gap-2">
                  <X className="w-3.5 h-3.5 text-red flex-shrink-0" />
                  <span className="text-xs font-mono text-red truncate">Syntax error: {results[0].error}</span>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-1.5">
                    {allPass ? (
                      <>
                        <div className="w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 text-emerald-400" />
                        </div>
                        <span className="text-xs font-medium text-emerald-400">All tests passed</span>
                        <span className="ml-auto text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5" /> +{PROBLEM.xp} XP
                        </span>
                      </>
                    ) : (
                      <>
                        <div className="w-4 h-4 rounded-full bg-red/20 flex items-center justify-center">
                          <X className="w-2.5 h-2.5 text-red" />
                        </div>
                        <span className="text-xs font-medium text-red">
                          {passedCount}/{PROBLEM.tests.length} tests passed
                        </span>
                      </>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
                    {results.map((r, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-[10px] font-mono">
                        {r.pass ? (
                          <Check className="w-2.5 h-2.5 text-emerald-400 flex-shrink-0" />
                        ) : (
                          <X className="w-2.5 h-2.5 text-red flex-shrink-0" />
                        )}
                        <span className="text-white/30 truncate">{r.label}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/[0.05] flex-shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={reset}
            className="flex items-center gap-1 text-[10px] font-mono text-white/20 hover:text-white/40 transition-colors"
          >
            <RotateCcw className="w-2.5 h-2.5" /> Reset
          </button>
          <span className="text-[10px] font-mono text-white/20">{code.split("\n").length} lines</span>
        </div>
        <button
          onClick={run}
          disabled={running}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-red hover:bg-red/90 disabled:opacity-50 text-white text-xs font-medium rounded-lg transition-colors"
        >
          {running ? <Loader2 className="w-3 h-3 animate-spin" /> : <Play className="w-3 h-3" />}
          {running ? "Running..." : "Run"}
        </button>
      </div>
    </div>
  );
}