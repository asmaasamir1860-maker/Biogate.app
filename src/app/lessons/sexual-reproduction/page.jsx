"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ThirdLesson() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);

  const stepImages = {
    1: "/images/7.jpeg", 
    2: "/images/8.jpeg", 
    3: "/images/9.jpeg", 
  };

  const questions = [
    { q: "ما هي العملية التي يتم فيها اندماج المشيج المذكر مع المشيج المؤنث؟", options: ["الانقسام", "الإخصاب", "العبور", "التجدد"], a: "الإخصاب" },
    { q: "يحتوي الزيجوت على العدد الكامل من الكروموسومات ويرمز له بـ...", options: ["N", "2N", "3N", "4N"], a: "2N" },
    { q: "تعتبر ظاهرة ........ هي المسؤول الرئيسي عن التنوع الوراثي في التكاثر الجنسي.", options: ["الانشطار", "التبرعم", "العبور", "التجدد"], a: "العبور" },
    { q: "يعتمد التكاثر الجنسي على الانقسام:", options: ["الميتوزي", "الميوزي", "البسيط", "الثنائي"], a: "الميوزي" },
    { q: "ينتج عن التكاثر اللاجنسي أفراد صفاتها الوراثية........ للفرد الأبوي.", options: ["مختلفة", "مطابقة تماماً", "نصفها فقط", "ضعف"], a: "مطابقة تماماً" }
  ];

  const handleAnswer = (selected) => {
    const isCorrect = selected === questions[currentQuiz].a;
    if (isCorrect) setScore(score + 1);
    setUserAnswers([...userAnswers, { q: questions[currentQuiz].q, selected, correct: questions[currentQuiz].a }]);
    if (currentQuiz + 1 < questions.length) setCurrentQuiz(currentQuiz + 1);
    else setShowResult(true);
  };

  // المكون المحدث: تم استخدام object-cover وجعل الصورة تملاً كامل المساحة
  const StepImage = ({ src }) => (
    <div className="flex justify-center my-8">
      <div className="w-[450px] h-[450px] border-8 border-purple-100 rounded-3xl overflow-hidden shadow-2xl bg-white flex items-center justify-center transition-transform hover:scale-105 duration-300">
        <img 
          src={src} 
          alt="شرح توضيحي" 
          className="w-full h-full object-cover" // تم التغيير لـ object-cover لتملأ المربع تماماً
        />
      </div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto p-6 dir-rtl text-right bg-white min-h-screen flex flex-col shadow-2xl border-t-8 border-purple-600 rounded-xl">
      <div className="flex-grow overflow-y-auto">
        
        {/* الصفحة 1: التعريف والخصائص */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <header className="bg-purple-600 text-white p-10 rounded-3xl shadow-md text-center">
              <h1 className="text-5xl font-extrabold italic underline decoration-yellow-300">الموضوع الثالث: التكاثر الجنسي</h1>
              <p className="mt-3 text-2xl font-medium italic underline">الهدف: فهم آلية التكاثر الجنسي وكيفية الحفاظ على النوع.</p>
            </header>

            <div className="p-8 bg-purple-50 rounded-2xl border-r-8 border-purple-500">
              <h2 className="text-4xl font-bold text-purple-900 mb-5 italic underline">تعريف التكاثر الجنسي:</h2>
              <p className="text-3xl leading-relaxed font-medium">
                عملية حيوية يشترك فيها فردان من نفس النوع (ذكر وأنثى) لإنتاج أفراد جديدة تجمع في صفاتها بين الأبوين.
              </p>
            </div>

            <StepImage src={stepImages[1]} />

            <div className="p-8 bg-white border-2 border-purple-100 rounded-3xl shadow-sm">
              <h3 className="text-3xl font-bold text-purple-900 mb-4 italic underline">خصائص التكاثر الجنسي:</h3>
              <ul className="space-y-5 text-2xl font-medium list-inside">
                <li>• يتم عن طريق فردين أبويين (ذكر وأنثى).</li>
                <li>• يتطلب وجود أجهزة وأعضاء تناسلية متخصصة.</li>
                <li>• يعتمد على الانقسام الميوزي لتكوين الأمشاج.</li>
                <li>• يعد مصدراً للتنوع الوراثي بين الأفراد.</li>
              </ul>
            </div>
          </div>
        )}

        {/* الصفحة 2: تكوين الأمشاج والإخصاب */}
        {step === 2 && (
          <div className="space-y-6 animate-in slide-in-from-left duration-500">
            <header className="bg-blue-600 text-white p-10 rounded-3xl shadow-md text-center">
              <h2 className="text-5xl font-bold italic underline">آلية التكاثر (الأمشاج والإخصاب)</h2>
            </header>
            
            <StepImage src={stepImages[2]} />

            <div className="p-8 bg-blue-50 rounded-2xl border-r-8 border-blue-500">
              <h3 className="font-bold text-3xl mb-4 underline">أولاً: تكوين الأمشاج:</h3>
              <p className="text-2xl leading-relaxed">
                تتكون الأمشاج من خلال **الانقسام الميوزي** (الاختزالي) للخلايا التناسلية، حيث يحتوي كل مشيج على نصف عدد الكروموسومات (N).
              </p>
            </div>

            <div className="p-8 bg-green-50 rounded-2xl border-r-8 border-green-500">
              <h3 className="font-bold text-3xl mb-4 underline">ثانياً: عملية الإخصاب:</h3>
              <p className="text-2xl mb-4">هي عملية اندماج المشيج المذكر (N) مع المشيج المؤنث (N) لتكوين الزيجوت (2N).</p>
              <div className="bg-white p-6 rounded-xl shadow-inner border border-green-100 text-3xl">
                <p className="font-medium"><span className="font-bold text-green-700">الزيجوت (اللقيحة):</span> هو الخلية الناتجة عن عملية الإخصاب والتي تحتوي على العدد الكامل من الكروموسومات (2N).</p>
              </div>
            </div>
          </div>
        )}

        {/* الصفحة 3: ظاهرة العبور والتنوع الوراثي */}
        {step === 3 && (
          <div className="space-y-6 animate-in slide-in-from-left duration-500">
            <header className="bg-green-600 text-white p-10 rounded-3xl shadow-md text-center">
              <h2 className="text-5xl font-bold italic underline">ظاهرة العبور والتنوع الوراثي</h2>
            </header>

            <StepImage src={stepImages[3]} />
            
            <div className="p-10 bg-purple-50 rounded-3xl border-2 border-purple-200">
              <h3 className="text-4xl font-bold text-purple-900 mb-5 underline">تعريف ظاهرة العبور:</h3>
              <p className="text-3xl leading-relaxed font-medium">
                هي عملية تبادل للجينات بين الكروماتيدات الداخلية في المجموعة الرباعية أثناء الطور التمهيدي الأول من الانقسام الميوزي.
              </p>
              <div className="mt-8 p-8 bg-white rounded-2xl border-r-8 border-red-500">
                <h4 className="font-bold text-3xl text-red-600 mb-3 underline">أهمية ظاهرة العبور:</h4>
                <p className="text-2xl font-bold leading-relaxed text-gray-800">تعمل على تنوع الصفات الوراثية بين أفراد النوع الواحد، ولذلك لا يشبه الأبناء آباءهم تماماً.</p>
              </div>
            </div>
          </div>
        )}

        {/* الصفحة 4: المقارنة (نفس الكود السابق مع خط مكبر) */}
        {step === 4 && (
          <div className="space-y-8 animate-in slide-in-from-left duration-500 text-center">
            <header className="bg-purple-800 text-white p-10 rounded-3xl shadow-md">
               <h2 className="text-5xl font-bold italic underline">مقارنة بين التكاثر الجنسي واللاجنسي</h2>
            </header>
            <div className="overflow-x-auto p-2">
              <table className="w-full border-collapse bg-white shadow-2xl rounded-2xl overflow-hidden border-2 border-purple-100">
                <thead>
                  <tr className="bg-purple-600 text-white">
                    <th className="p-8 border-2 text-4xl font-bold">وجه المقارنة</th>
                    <th className="p-8 border-2 text-4xl font-bold">التكاثر اللاجنسي</th>
                    <th className="p-8 border-2 text-4xl font-bold">التكاثر الجنسي</th>
                  </tr>
                </thead>
                <tbody className="text-3xl font-medium">
                  <tr>
                    <td className="p-8 border-2 bg-purple-50 font-bold">عدد الآباء</td>
                    <td className="p-8 border-2">فرد واحد</td>
                    <td className="p-8 border-2">فردان</td>
                  </tr>
                  <tr>
                    <td className="p-8 border-2 bg-purple-50 font-bold">نوع الانقسام</td>
                    <td className="p-8 border-2">ميتوزي</td>
                    <td className="p-8 border-2">ميوزي</td>
                  </tr>
                  <tr>
                    <td className="p-8 border-2 bg-purple-50 font-bold">الصفات</td>
                    <td className="p-8 border-2">مطابقة تماماً</td>
                    <td className="p-8 border-2">متنوعة</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* الصفحة 5: الاختبار */}
        {step === 5 && (
          <div className="space-y-6">
            {!showResult ? (
              <div className="bg-gray-50 p-12 rounded-3xl shadow-inner text-center border-2 border-dashed border-purple-200">
                <h2 className="text-4xl font-bold text-purple-800 mb-8 underline italic">اختبار (السؤال {currentQuiz + 1} من 5)</h2>
                <p className="text-4xl mb-12 font-bold text-gray-900 italic">"{questions[currentQuiz].q}"</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {questions[currentQuiz].options.map((opt) => (
                    <button key={opt} onClick={() => handleAnswer(opt)} className="bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-purple-500 hover:bg-purple-50 transition-all font-bold text-3xl shadow-sm text-gray-700 italic active:scale-95">{opt}</button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white p-12 rounded-3xl shadow-2xl border-t-8 border-green-500 text-right">
                <h2 className="text-5xl font-black text-center mb-10 text-purple-900 italic">نتيجتك النهائية: {score} من 5</h2>
                <button onClick={() => window.location.reload()} className="w-full bg-purple-900 text-white py-5 rounded-2xl font-bold text-3xl mt-8 shadow-lg italic transition-colors active:scale-95">إعادة الدرس والاختبار</button>
              </div>
            )}
          </div>
        )}
      </div>

      {!showResult && (
        <footer className="mt-12 flex justify-between items-center bg-gray-50 p-6 rounded-3xl border border-gray-100 shadow-inner">
          <button onClick={() => router.push('/lessons')} className="bg-red-500 text-white px-10 py-4 rounded-xl font-bold hover:bg-red-600 shadow-md text-2xl italic transition-all active:scale-95">خروج للدروس</button>
          <div className="flex gap-5">
            <button onClick={() => setStep(prev => prev - 1)} disabled={step === 1} className={`px-10 py-4 rounded-xl font-bold text-2xl italic ${step === 1 ? 'bg-gray-200 text-gray-400' : 'bg-white border-2 border-purple-600 text-purple-600 hover:bg-purple-50 shadow-sm transition-all active:scale-95'}`}>السابق</button>
            <button onClick={() => setStep(prev => prev + 1)} disabled={step === 5} className={`px-10 py-4 rounded-xl font-bold text-2xl italic ${step === 5 ? 'bg-gray-200 text-gray-400' : 'bg-purple-600 text-white hover:bg-purple-700 shadow-md transition-all active:scale-95'}`}>
              {step === 4 ? 'ابدأ الاختبار' : 'التالي'}
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}