"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function QuizPage() {
  const questions = [
    { q: "عملية حيوية تضمن استمرار نوع الكائن الحي وحمايته من الانقراض:", a: ["التنفس", "التكاثر", "الإخراج"], correct: 1 },
    { q: "يعتمد التكاثر اللاجنسي بشكل أساسي على الانقسام...", a: ["الميوزي", "الميتوزي", "الاختزالي"], correct: 1 },
    { q: "في أي نوع من التكاثر يختفي الفرد الأبوي (الخلية الأم) تماماً؟", a: ["التبرعم", "التجدد", "الانشطار الثنائي"], correct: 2 },
    { q: "من الكائنات وحيدة الخلية التي تتكاثر بالتبرعم وتكون مستعمرات:", a: ["البكتيريا", "فطر الخميرة", "البراميسيوم"], correct: 1 },
    { q: "يتكاثر نجم البحر عن طريق...", a: ["التجدد", "الأبواغ", "الانشطار"], correct: 0 },
    { q: "لكي يتكاثر نجم البحر بالتجدد، يجب أن يحتوي الذراع المقطوع على جزء من:", a: ["المادة الوراثية", "القرص المركزي", "الحافظة الجرثومية"], correct: 1 },
    { q: "توجد الجراثيم داخل أعضاء خاصة في فطر عفن الخبز تسمى...", a: ["درنات", "براعم", "حوافظ جرثومية"], correct: 2 },
    { q: "يُعتبر التكاثر بـ... من أكثر صور التكاثر اللاجنسي انتشاراً في الفطريات:", a: ["الأبواغ (الجراثيم)", "الانشطار", "التكاثر الخضري"], correct: 0 },
    { q: "التكاثر الخضري الذي يتم في المعامل باستخدام أجزاء صغيرة يسمى زراعة...", a: ["البذور", "الأنسجة", "الأبواغ"], correct: 1 },
    { q: "يعتمد التكاثر الجنسي على الانقسام الـ...", a: ["ميتوزي", "ميوزي (اختزالي)", "ثنائي"], correct: 1 },
    { q: "يحتوي المشيج (المذكر أو المؤنث) على عدد كروموسومات يرمز له بـ...", a: ["2N", "N", "4N"], correct: 1 },
    { q: "تسمى الظاهرة التي تسبب التنوع الوراثي في التكاثر الجنسي بـ...", a: ["الانشطار", "التبرعم", "ظاهرة العبور"], correct: 2 },
    { q: "عند اندماج المشيج المذكر مع المشيج المؤنث تتكون خلية تسمى...", a: ["الزيجوت", "الحافظة", "البرعم"], correct: 0 },
    { q: "يحتوي الزيجوت على العدد الـ... من الكروموسومات (2N):", a: ["نصف", "الكامل", "الربع"], correct: 1 },
    { q: "من الكائنات عديدة الخلايا التي تتكاثر بالتبرعم:", a: ["الهيدرا والإسفنج", "الأميبا", "البكتيريا"], correct: 0 },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const speak = (text) => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA';
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(index);
    const correct = index === questions[currentQuestion].correct;
    setIsCorrect(correct);

    if (correct) {
      setScore(score + 1);
      speak("رائع! إجابة صحيحة");
    } else {
      speak("فكر مرة أخرى");
    }

    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F0FFF4] p-6 text-right font-sans" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <header className="bg-green-600 p-10 rounded-[40px] text-white text-center mb-10 shadow-lg">
          <h1 className="text-5xl font-black mb-2 text-white">اختبار علوم التكاثر 🧬</h1>
          <p className="text-2xl font-bold text-green-100">كن عالماً متميزاً وأجب عن الأسئلة</p>
        </header>

        {!showResult ? (
          <div className="bg-white p-12 rounded-[50px] border-4 border-green-200 text-center shadow-2xl">
            <div className="mb-10">
              <span className="bg-green-600 text-white py-3 px-8 rounded-full font-black text-2xl">
                السؤال {currentQuestion + 1} من {questions.length}
              </span>
            </div>
            
            <h2 className="text-4xl font-black text-black mb-12 leading-relaxed">
               {questions[currentQuestion].q}
            </h2>
            
            <div className="grid grid-cols-1 gap-6">
              {questions[currentQuestion].a.map((option, idx) => {
                let buttonStyle = "bg-green-50 text-black border-green-100"; 
                
                if (selectedAnswer === idx) {
                  buttonStyle = isCorrect 
                    ? "bg-green-500 text-white border-green-700" 
                    : "bg-red-500 text-white border-red-700";
                }

                return (
                  <button
                    key={idx}
                    disabled={selectedAnswer !== null}
                    onClick={() => handleAnswer(idx)}
                    className={`${buttonStyle} border-4 py-8 px-10 rounded-3xl text-3xl font-black transition-all shadow-lg active:scale-95 hover:border-green-400`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="h-24 mt-12">
              {selectedAnswer !== null && (
                <div className={`text-5xl font-black p-4 rounded-3xl inline-block ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                  {isCorrect ? "🌿 أحسنت! إجابة صحيحة" : "❌ حاول مرة أخرى"}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white p-16 rounded-[60px] border-8 border-green-600 text-center shadow-2xl">
            <h2 className="text-6xl font-black text-green-600 mb-8 italic">مبارك النجاح! 🌟</h2>
            <p className="text-5xl font-black mb-12 text-gray-900 underline underline-offset-8">
              نتيجتك النهائية: {score} من {questions.length}
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
               <button onClick={() => window.location.reload()} className="bg-green-600 text-white py-6 px-14 rounded-full font-black text-2xl shadow-xl hover:scale-105 transition-all">
                إعادة الاختبار 🔄
              </button>
              <Link href="/lessons">
                <button className="bg-black text-white py-6 px-14 rounded-full font-black text-2xl shadow-xl hover:scale-105 transition-all">
                  العودة لدروسنا التعليمية 📚
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}