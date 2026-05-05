"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [showQuiz, setShowQuiz] = useState(false);
  const [userAnswers, setUserAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const questions = [
    { id: 1, question: "ما هو الهدف الأساسي من عملية التكاثر؟", options: ["إنتاج الطاقة", "حماية النوع من الانقراض", "النمو", "الحركة"], answer: "حماية النوع من الانقراض" },
    { id: 2, question: "التكاثر الذي يتم عن طريق فرد أبوي واحد هو:", options: ["جنسي", "لاجنسي", "تزاوجي", "إخصاب"], answer: "لاجنسي" },
    { id: 3, question: "يحدث الانشطار الثنائي في كائن وحيد الخلية مثل:", options: ["البكتيريا", "نجم البحر", "الهيدرا", "الإسفنج"], answer: "البكتيريا" },
    { id: 4, question: "في أي نوع يختفي الفرد الأبوي بعد الانقسام؟", options: ["التبرعم", "الانشطار الثنائي", "التجدد", "التكاثر بالبذور"], answer: "الانشطار الثنائي" },
    { id: 5, question: "يتكاثر فطر الخميرة عن طريق:", options: ["الجراثيم", "التجدد", "التبرعم", "الانشطار"], answer: "التبرعم" },
    { id: 6, question: "قدرة الجزء المفقود على النمو لتكوين فرد كامل تسمى:", options: ["تبرعم", "تجدد", "إخصاب", "عبور"], answer: "تجدد" },
    { id: 7, question: "يعتمد التكاثر اللاجنسي بشكل أساسي على الانقسام:", options: ["الميوزي", "الميتوزي", "الاختزالي", "الثنائي"], answer: "الميتوزي" },
    { id: 8, question: "ظاهرة العبور هي المسؤول الأول عن التنوع الوراثي في التكاثر:", options: ["الخضري", "اللاجنسي", "الجنسي", "بالتبرعم"], answer: "الجنسي" },
    { id: 9, question: "يحتوي الزيجوت على العدد الكامل من الكروموسومات ويرمز له بـ:", options: ["N", "2N", "3N", "4N"], answer: "2N" },
    { id: 10, question: "من أمثلة التكاثر الخضري الصناعي:", options: ["الدرنات", "الأبصال", "زراعة الأنسجة", "الجريات"], answer: "زراعة الأنسجة" }
  ];

  const handleOptionChange = (questionId, selectedOption) => {
    setUserAnswers({
      ...userAnswers,
      [questionId]: selectedOption
    });
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach(q => {
      if (userAnswers[q.id] === q.answer) score++;
    });
    return score;
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed text-gray-800 font-sans" 
      dir="rtl"
      style={{ 
        //d:\web-project\biogate-app\public\images\10.jpeg استبدال مسار الصورة هنا. تأكدي أن الصورة اسمها 10.jpg (أو png) داخل مجلد public
        backgroundImage: `url('/images/10.jpeg')` 
      }}
    >
      <main className="flex flex-col items-center justify-center px-4 py-10">
        
        {!showQuiz ? (
          <div className="text-center animate-fade-in py-20 bg-white/40 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-white/50">
            <h1 className="text-5xl font-bold text-[#2e7d32] mb-4">مرحباً بك في BioGate 🧬</h1>
            <p className="text-xl text-gray-900 mb-8 font-medium">هل أنت مستعد لتصبح بطلاً في عالم الأحياء؟ 🧪 رحلتك تبدأ الآن لاكتشاف أسرار التكاثر والحياة بطريقة ممتعة! 🚀</p>
            <div className="flex gap-4 justify-center">
              <Link href="/lessons">
                <button className="bg-[#2e7d32] text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-[#1b5e20] transition transform hover:scale-105">ابدأ التعلم 📖</button>
              </Link>
              <button onClick={() => setShowQuiz(true)} className="bg-white/80 border-2 border-[#2e7d32] text-[#2e7d32] px-8 py-4 rounded-full font-bold hover:bg-green-50 transition transform hover:scale-105">اختبر معلوماتك 📝</button>
            </div>
          </div>
        ) : showResult ? (
          <div className="w-full max-w-3xl bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-xl border-t-8 border-[#2e7d32]">
            <h2 className="text-3xl font-bold text-[#2e7d32] mb-6 text-center">نتيجتك النهائية: {calculateScore()} من {questions.length}</h2>
            <div className="space-y-6">
              {questions.map((q) => (
                <div key={q.id} className={`p-4 rounded-xl border-2 ${userAnswers[q.id] === q.answer ? 'border-green-200 bg-green-50/80' : 'border-red-200 bg-red-50/80'}`}>
                  <p className="font-bold text-lg mb-2">{q.id}- {q.question}</p>
                  <p className="text-sm">إجابتك: <span className={userAnswers[q.id] === q.answer ? 'text-green-700' : 'text-red-700'}>{userAnswers[q.id] || "لم يتم الإجابة"}</span></p>
                  {userAnswers[q.id] !== q.answer && <p className="text-sm text-green-700 font-bold">الإجابة الصحيحة: {q.answer}</p>}
                </div>
              ))}
            </div>
            <button onClick={() => { setShowQuiz(false); setShowResult(false); setUserAnswers({}); }} className="mt-8 w-full bg-[#2e7d32] text-white py-4 rounded-xl font-bold text-xl hover:bg-[#1b5e20] transition">العودة للرئيسية</button>
          </div>
        ) : (
          <div className="w-full max-w-3xl">
            <h2 className="text-3xl font-bold text-[#2e7d32] mb-8 text-center underline bg-white/60 py-2 rounded-lg backdrop-blur-sm">الاختبار الشامل 📝</h2>
            <div className="space-y-8">
              {questions.map((q) => (
                <div key={q.id} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-md border border-white/50">
                  <h3 className="text-xl font-bold mb-4 text-gray-700">{q.id}. {q.question}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {q.options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionChange(q.id, option)}
                        className={`p-4 text-right rounded-xl border-2 transition-all font-medium ${
                          userAnswers[q.id] === option 
                          ? 'border-[#2e7d32] bg-[#e8f5e9] text-[#1b5e20] shadow-sm' 
                          : 'border-gray-100 bg-white/50 hover:border-green-200 hover:bg-white'
                        }`}
                      >
                        <span className={`inline-block w-4 h-4 ml-2 rounded-full border-2 ${userAnswers[q.id] === option ? 'bg-[#2e7d32] border-[#2e7d32]' : 'border-gray-400'}`}></span>
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => {
                if(Object.keys(userAnswers).length < questions.length) {
                  alert("يرجى الإجابة على جميع الأسئلة قبل التسليم");
                } else {
                  setShowResult(true);
                  window.scrollTo(0, 0);
                }
              }}
              className="mt-12 w-full bg-[#2e7d32] hover:bg-[#1b5e20] text-white py-5 rounded-2xl font-bold text-2xl shadow-xl transition-transform active:scale-95"
            >
              تسليم الإجابات وإنهاء الاختبار ✅
            </button>
          </div>
        )}
      </main>
    </div>
  );
}