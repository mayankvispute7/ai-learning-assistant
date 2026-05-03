"use client";

import { useState } from "react";

interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
}

interface AIData {
  summary: string;
  keyPoints: string[];
  quiz: QuizQuestion[];
}

export default function Home() {
  const [topic, setTopic] = useState("");
  const [grade, setGrade] = useState("10");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AIData | null>(null);

  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); 
    setIsLoading(true);
    setError(null);
    setResult(null);
    setSelectedAnswers({});
    setShowResults(false);
    
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, grade }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setResult(data);
      } else {
        setError(data.error || "Something went wrong.");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to connect to the server.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectAnswer = (questionIndex: number, option: string) => {
    if (showResults) return;
    setSelectedAnswers(prev => ({ ...prev, [questionIndex]: option }));
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-200 flex flex-col items-center p-6 md:p-12">
      
      {!result && (
        <div className="max-w-md w-full bg-neutral-900 border border-neutral-800 rounded-xl shadow-2xl p-8 mt-12">
          <h1 className="text-3xl font-bold text-cyan-400 mb-6 text-center tracking-tight">
            AI Learning Assistant
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="topic" className="block text-sm font-medium text-neutral-400 mb-2">What do you want to learn?</label>
              <input type="text" id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} required className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white" />
            </div>

            <div>
              <label htmlFor="grade" className="block text-sm font-medium text-neutral-400 mb-2">Select Grade Level</label>
              <select id="grade" value={grade} onChange={(e) => setGrade(e.target.value)} className="w-full px-4 py-3 bg-neutral-950 border border-neutral-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white">
                {[6, 7, 8, 9, 10, 11, 12].map((g) => <option key={g} value={g}>Grade {g}</option>)}
              </select>
            </div>

            <button type="submit" disabled={isLoading} className={`w-full py-3 px-4 font-bold rounded-lg transition-all duration-300 ${isLoading ? "bg-neutral-800 text-neutral-500 cursor-not-allowed" : "bg-cyan-500 hover:bg-cyan-400 text-neutral-950 shadow-[0_0_15px_rgba(6,182,212,0.4)]"}`}>
              {isLoading ? "Generating Lesson..." : "Generate Lesson"}
            </button>
            {error && <p className="text-red-400 text-sm text-center mt-4 bg-red-950/30 p-3 rounded-md">{error}</p>}
          </form>
        </div>
      )}

      {result && (
        <div className="max-w-4xl w-full space-y-8 animate-in fade-in duration-500">
          <div className="flex justify-between items-center bg-neutral-900 p-6 rounded-xl border border-neutral-800 shadow-lg">
            <div>
              <h2 className="text-2xl font-bold text-white capitalize">{topic}</h2>
              <p className="text-cyan-400 text-sm">Grade {grade} Lesson</p>
            </div>
            <button onClick={() => setResult(null)} className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-sm transition-colors border border-neutral-700">Start New Topic</button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-neutral-900 p-8 rounded-xl border border-neutral-800 shadow-lg">
              <h3 className="text-xl font-semibold text-cyan-400 mb-4">💡 Simplified Summary</h3>
              <p className="text-neutral-300 leading-relaxed text-lg">{result.summary}</p>
            </div>
            <div className="bg-neutral-900 p-8 rounded-xl border border-neutral-800 shadow-lg">
              <h3 className="text-xl font-semibold text-cyan-400 mb-4">🔑 Key Points</h3>
              <ul className="space-y-3">
                {result.keyPoints.map((point, index) => (
                  <li key={index} className="flex gap-3 text-neutral-300"><span className="text-cyan-500 font-bold">•</span>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-neutral-900 p-8 rounded-xl border border-neutral-800 shadow-lg">
             <h3 className="text-2xl font-semibold text-cyan-400 mb-6">📝 Knowledge Check</h3>
             <div className="space-y-8">
               {result.quiz.map((q, qIndex) => (
                 <div key={qIndex} className="space-y-4">
                   <p className="text-lg text-white font-medium">{qIndex + 1}. {q.question}</p>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {q.options.map((opt, oIndex) => {
                       const isSelected = selectedAnswers[qIndex] === opt;
                       const isCorrect = opt === q.answer || opt.startsWith(q.answer) || q.answer.includes(opt);
                       
                       let btnStyle = "bg-neutral-950 border-neutral-800 text-neutral-400 hover:border-cyan-500 hover:text-cyan-400";
                       
                       if (showResults) {
                         if (isCorrect) btnStyle = "bg-emerald-900/30 border-emerald-500 text-emerald-400";
                         else if (isSelected && !isCorrect) btnStyle = "bg-red-900/30 border-red-500 text-red-400";
                         else btnStyle = "bg-neutral-950 border-neutral-800 text-neutral-600 opacity-50";
                       } else if (isSelected) {
                         btnStyle = "bg-cyan-900/30 border-cyan-500 text-cyan-400";
                       }

                       return (
                         <button key={oIndex} onClick={() => handleSelectAnswer(qIndex, opt)} disabled={showResults} className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${btnStyle}`}>
                           {opt}
                         </button>
                       );
                     })}
                   </div>
                 </div>
               ))}
             </div>

             {/* Final Score Display */}
             {Object.keys(selectedAnswers).length === result.quiz.length && (
               <div className="mt-8 pt-6 border-t border-neutral-800 text-center animate-in fade-in">
                 {!showResults ? (
                   <button onClick={() => setShowResults(true)} className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-bold rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all transform hover:-translate-y-1">
                     Grade My Quiz
                   </button>
                 ) : (
                   <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-xl inline-block">
                     <p className="text-neutral-400 mb-2">Your Final Score</p>
                     <p className="text-4xl font-bold text-cyan-400">
                       {result.quiz.filter((q, i) => {
                         const sel = selectedAnswers[i];
                         return sel === q.answer || sel?.startsWith(q.answer) || q.answer.includes(sel);
                       }).length} / {result.quiz.length}
                     </p>
                   </div>
                 )}
               </div>
             )}
          </div>
        </div>
      )}
    </main>
  );
}