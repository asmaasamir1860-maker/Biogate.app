"use client";
import { useState } from 'react';

export default function QuizPage() {
  // 1. تعريف الأسئلة (10 أسئلة)
  const questions = [
    { id: 1, text: "الوظيفة الحيوية التي تهدف لحماية النوع هي؟", options: ["التنفس", "التكاثر", "الإخراج", "الإحساس"], correct: "التكاثر" },
    { id: 2, text: "يعتمد التكاثر الجنسي على انقسام؟", options: ["ميتوزي", "ميوزي", "ثنائي", "تبرعم"], correct: "ميوزي" },
    { id: 3, text: "من الكائنات التي تتكاثر بالتبرعم؟", options: ["الهيدرا", "الأميبا", "البكتيريا", "سمك البلطي"], correct: "الهيدرا" },
    { id: 4, text: "يحدث التكاثر اللاجنسي في؟", options: ["الإنسان", "الثدييات", "الكائنات وحيدة الخلية", "الطيور"], correct: "الكائنات وحيدة الخلية" },
    { id: 5, text: "عدد الكروموسومات في المشيج يكون؟", options: ["2n", "n", "3n", "4n"], correct: "n" },
    { id: 6, text: "تحدث ظاهرة العبور في الطور؟", options: ["التمهيدي الأول", "الاستوائي", "الانفصالي", "النهائي"], correct: "التمهيدي الأول" },
    { id: 7, text: "يعتبر الانشطار الثنائي نوعاً من التكاثر؟", options: ["الجنسي", "اللاجنسي", "بالجراثيم", "بالخضر"], correct: "اللاجنسي" },
    { id: 8, text: "يتكاثر فطر عيش الغراب بواسطة؟", options: ["التبرعم", "الجراثيم", "التجدد", "الأمشاج"], correct: "الجراثيم" },
    { id: 9, text: "يحتوي الزيجوت على عدد كروموسومات؟", options: ["نصف الأصلي", "العدد الكامل", "الربع", "لا يوجد"], correct: "العدد الكامل" },
    { id: 10, text: "يؤدي التكاثر الجنسي إلى؟", options: ["تطابق وراثي", "تنوع وراثي", "انقراض النوع", "ثبات الصفات"], correct: "تنوع وراثي" },
  ];

  // 2. الـ States لإدارة الإجابات والنتائج
  const [userAnswers, setUserAnswers] = useState({}); // لتخزين اختيارات الطالب
  const [showResult, setShowResult] = useState(false); // لإظهار النتيجة النهائية
  const [score, setScore] = useState(0);

  // 3. وظيفة اختيار الإجابة (بتحتفظ بالإجابة فقط)
  const handleSelect = (questionId, selectedOption) => {
    setUserAnswers({ ...userAnswers, [questionId]: selectedOption });
  };

  // 4. وظيفة حساب النتيجة عند الإرسال
  const handleSubmit = () => {
    let finalScore = 0;
    questions.forEach((q) => {
      if (userAnswers[q.id] === q.correct) {
        finalScore++;
      }
    });
    setScore(finalScore);
    setShowResult(true);
    window.scrollTo(0, 0); // يطلع الطالب لفوق يشوف النتيجة
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 text-right" dir="rtl">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-center text-green-700 mb-8 border-b pb-4">إختبار الأحياء - الدرس الأول</h1>

        {!showResult ? (
          /* --- واجهة الأسئلة --- */
          <div>
            {questions.map((q, index) => (
              <div key={q.id} className="mb-8 p-5 border rounded-xl bg-gray-50">
                <p className="text-lg font-bold mb-4">{index + 1}- {q.text}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {q.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleSelect(q.id, opt)}
                      className={`p-3 rounded-lg border-2 transition-all text-right ${
                        userAnswers[q.id] === opt 
                        ? "border-green-500 bg-green-50 shadow-inner" 
                        : "border-gray-200 bg-white hover:border-green-300"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <button
              onClick={handleSubmit}
              disabled={Object.keys(userAnswers).length < 10}
              className={`w-full py-4 rounded-xl text-white font-bold text-xl transition-all ${
                Object.keys(userAnswers).length < 10 
                ? "bg-gray-400 cursor-not-allowed" 
                : "bg-green-600 hover:bg-green-700 shadow-lg"
              }`}
            >
              {Object.keys(userAnswers).length < 10 ? "أجب على جميع الأسئلة للإرسال" : "إرسال الإجابات"}
            </button>
          </div>
        ) : (
          /* --- واجهة النتيجة والتقرير --- */
          <div className="animate-in fade-in duration-500">
            <div className="text-center p-6 bg-green-100 rounded-xl mb-8">
              <h2 className="text-4xl font-black text-green-800 mb-2">درجتك: {score} من 10</h2>
              <p className="text-gray-700 font-medium">
                {score >= 5 ? "أحسنت! استمر في المراجعة." : "تحتاج لمراجعة الدرس مرة أخرى."}
              </p>
            </div>

            <h3 className="text-2xl font-bold mb-4 text-gray-800">مراجعة الإجابات:</h3>
            <div className="space-y-4">
              {questions.map((q, index) => (
                <div key={q.id} className={`p-4 border-r-8 rounded-lg ${
                  userAnswers[q.id] === q.correct ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"
                }`}>
                  <p className="font-bold mb-2">{index + 1}- {q.text}</p>
                  <p className="text-sm">إجابتك: <span className="font-bold">{userAnswers[q.id] || "لم يتم الإجابة"}</span></p>
                  {userAnswers[q.id] !== q.correct && (
                    <p className="text-sm text-green-700 font-bold mt-1">الإجابة الصحيحة: {q.correct}</p>
                  )}
                </div>
              ))}
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="mt-8 w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700"
            >
              إعادة الاختبار
            </button>
          </div>
        )}
      </div>
    </div>
  );
}