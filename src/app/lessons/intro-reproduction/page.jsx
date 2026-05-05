"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function FirstLesson() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);

  const lessonImages = {
    step1: "/images/2.jpeg", 
    step2: "/images/1.jpg", 
    step3: "/images/3.jpeg"  
  };

  const questions = [
    { q: "يحدث التكاثر بالانشطار الثنائي في كائن مثل...", options: ["الأميبا", "الهيدرا", "نجم البحر", "الإنسان"], a: "الأميبا" },
    { q: "ما هي العملية التي تضمن حماية الأنواع من الانقراض؟", options: ["التنفس", "التكاثر", "الإخراج", "الحركة"], a: "التكاثر" },
    { q: "يعتمد التكاثر اللاجنسي بشكل أساسي على الانقسام...", options: ["الميوزي", "الميتوزي", "الاختزالي", "الخلوي البسيط"], a: "الميتوزي" },
    { q: "أي من الكائنات التالية يتكاثر لاجنسياً وهو عديد الخلايا؟", options: ["البكتيريا", "الأميبا", "الهيدرا", "البراميسيوم"], a: "الهيدرا" },
    { q: "لماذا يحافظ التكاثر اللاجنسي على التركيب الوراثي؟", options: ["لأنه يعتمد على فردين", "لأنه يعتمد على الانقسام الميتوزي", "لأنه يحدث في الظروف القاسية", "لأنه ينتج أفراداً مختلفة"], a: "لأنه يعتمد على الانقسام الميتوزي" }
  ];

  const handleAnswer = (selected) => {
    const isCorrect = selected === questions[currentQuiz].a;
    if (isCorrect) setScore(score + 1);
    setUserAnswers([...userAnswers, { q: questions[currentQuiz].q, selected, correct: questions[currentQuiz].a }]);
    if (currentQuiz + 1 < questions.length) setCurrentQuiz(currentQuiz + 1);
    else setShowResult(true);
  };

  const ImageFrame = ({ src, alt }) => (
    <div className="max-w-2xl mx-auto w-full aspect-square my-10 rounded-[3.5rem] overflow-hidden shadow-2xl border-[10px] border-white ring-12 ring-blue-50 bg-gray-50 flex items-center justify-center">
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-fill transition-transform duration-500 hover:scale-105" 
        style={{ imageRendering: 'auto' }}
        onError={(e) => { e.target.src = "https://via.placeholder.com/600x600?text=Image+Not+Found"; }}
      />
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-10 dir-rtl text-right bg-white min-h-screen flex flex-col shadow-2xl border-t-[16px] border-blue-600 rounded-[3rem]" dir="rtl">
      <div className="flex-grow overflow-y-auto px-6">
        
        {/* الصفحة 1: مفهوم التكاثر */}
        {step === 1 && (
          <div className="space-y-12 animate-in fade-in duration-500">
            <header className="bg-blue-600 text-white p-12 rounded-[3rem] shadow-xl text-center">
              <h1 className="text-5xl md:text-6xl font-black italic underline decoration-yellow-400 mb-6">مفهوم التكاثر وأهميته</h1>
              <p className="text-2xl md:text-3xl font-bold opacity-95">الهدف: استنتاج الهدف الأساسي من عملية التكاثر</p>
            </header>

            <ImageFrame src={lessonImages.step1} alt="مفهوم التكاثر" />

            <div className="p-10 bg-blue-50 rounded-[3rem] border-r-[16px] border-blue-500 shadow-md">
              <p className="text-3xl md:text-4xl font-black text-blue-900 leading-relaxed">
                • تنتقل الصفات الوراثية من الآباء إلى الأبناء عبر عملية التكاثر.
              </p>
            </div>

            <div className="p-12 bg-white border-8 border-blue-50 rounded-[3.5rem] shadow-inner">
              <h2 className="text-4xl font-black text-blue-800 mb-8 italic underline decoration-blue-200">تعريف التكاثر:</h2>
              <p className="text-3xl md:text-4xl leading-[1.8] text-gray-800 font-medium">
                هو <span className="text-blue-600 font-black text-5xl">عملية حيوية</span> يقوم فيها الكائن الحي بإنتاج أفراد جديدة من نفس نوعه، مما يضمن <span className="bg-yellow-100 px-3 py-1 rounded-lg">استمراره وحمايته من الانقراض</span>.
              </p>
            </div>
          </div>
        )}

        {/* الصفحة 2: التكاثر اللاجنسي */}
        {step === 2 && (
          <div className="space-y-12 animate-in slide-in-from-left duration-500">
            {/* تم تعديل العنوان هنا ليصبح Header ملون */}
            <header className="bg-emerald-600 text-white p-12 rounded-[3rem] shadow-xl text-center">
              <h1 className="text-5xl md:text-6xl font-black italic underline decoration-emerald-100 mb-4">التكاثر اللاجنسي</h1>
              <p className="text-2xl md:text-3xl font-bold opacity-95">استكشاف خصائص الأفراد الناتجة من فرد أبوي واحد</p>
            </header>
            
            <ImageFrame src={lessonImages.step2} alt="خصائص التكاثر اللاجنسي" />

            <div className="p-12 bg-emerald-50 rounded-[3.5rem] border-r-[16px] border-emerald-500 shadow-md">
              <h3 className="text-3xl font-black mb-6 italic underline text-emerald-800">ما هو التكاثر اللاجنسي؟</h3>
              <p className="text-3xl md:text-4xl font-bold leading-relaxed text-gray-800">
                عملية حيوية يقوم فيها <span className="text-emerald-700 font-black">فرد أبوي واحد</span> بإنتاج أفراد جديدة مطابقة له تماماً في صفاتها الوراثية.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="p-10 bg-white border-8 border-blue-100 rounded-[3rem] shadow-lg">
                <h4 className="text-3xl font-black text-blue-800 mb-6 underline decoration-blue-200">كائنات وحيدة الخلية:</h4>
                <ul className="space-y-5 text-3xl font-bold text-gray-700">
                  <li className="flex items-center gap-3">🔹 الأميبا</li>
                  <li className="flex items-center gap-3">🔹 البكتيريا</li>
                  <li className="flex items-center gap-3">🔹 فطر الخميرة</li>
                </ul>
              </div>
              <div className="p-10 bg-white border-8 border-emerald-100 rounded-[3rem] shadow-lg">
                <h4 className="text-3xl font-black text-emerald-800 mb-6 underline decoration-emerald-200">كائنات عديدة الخلايا:</h4>
                <ul className="space-y-5 text-3xl font-bold text-gray-700">
                  <li className="flex items-center gap-3">🌿 نجم البحر</li>
                  <li className="flex items-center gap-3">🌿 الهيدرا</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* الصفحة 3: الانشطار الثنائي */}
        {step === 3 && (
          <div className="space-y-12 animate-in slide-in-from-left duration-500">
            {/* تم تعديل العنوان هنا ليصبح Header ملون */}
            <header className="bg-blue-600 text-white p-12 rounded-[3rem] shadow-xl text-center">
              <h1 className="text-5xl md:text-6xl font-black italic underline decoration-yellow-400 mb-4">التكاثر بالانشطار الثنائي</h1>
              <p className="text-2xl md:text-3xl font-bold opacity-95">أولى صور التكاثر اللاجنسي في الكائنات الدقيقة</p>
            </header>
            
            <ImageFrame src={lessonImages.step3} alt="الانشطار الثنائي" />

            <div className="p-12 bg-blue-50 rounded-[4rem] border-8 border-blue-200 shadow-xl">
              <h3 className="text-4xl font-black text-blue-900 mb-8 italic underline">كيف تتم العملية؟</h3>
              <div className="space-y-8 text-3xl md:text-4xl leading-[1.8]">
                <p className="font-bold text-gray-800">
                  ينشطر الفرد الأبوي وحيد الخلية إلى <span className="text-blue-700 font-black">خليتين متماثلتين تماماً</span>.
                </p>
                <div className="bg-white p-10 rounded-[3.5rem] border-4 border-blue-100 shadow-inner">
                  <p className="text-red-600 font-black text-4xl mb-6 italic underline text-center">⚠️ معلومة هامة جداً:</p>
                  <p className="font-black text-blue-800 text-center leading-relaxed">
                    في هذا النوع، "يختفي الفرد الأبوي" تماماً لأنه ينقسم ويتحول إلى الأبناء الجدد.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* الاختبار */}
        {step === 4 && (
          <div className="space-y-10 py-12">
            {!showResult ? (
              <div className="bg-gray-50 p-14 rounded-[4rem] shadow-2xl text-center border-8 border-dashed border-blue-300">
                <h2 className="text-4xl font-black text-blue-800 mb-10 underline italic">اختبر معلوماتك (السؤال {currentQuiz + 1})</h2>
                <p className="text-4xl md:text-5xl mb-14 font-black text-gray-800 px-6 leading-tight">"{questions[currentQuiz].q}"</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {questions[currentQuiz].options.map((opt) => (
                    <button key={opt} onClick={() => handleAnswer(opt)} className="bg-white p-10 rounded-[2.5rem] border-8 border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all font-black text-3xl shadow-xl active:scale-95 text-gray-700">{opt}</button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white p-14 rounded-[4rem] shadow-2xl border-t-[20px] border-green-500 animate-in zoom-in duration-300">
                <h2 className="text-6xl font-black text-center mb-12 text-blue-900 underline italic">نتيجتك: {score} من 5</h2>
                <div className="space-y-10">
                   {userAnswers.map((item, index) => (
                    item.selected !== item.correct && (
                      <div key={index} className="p-10 bg-red-50 rounded-[3rem] border-r-[16px] border-red-500 text-right shadow-md">
                        <p className="text-3xl font-black text-gray-800 mb-4">{item.q}</p>
                        <p className="text-green-700 text-3xl font-black italic">الإجابة الصحيحة هي: {item.correct}</p>
                      </div>
                    )
                  ))}
                  <button onClick={() => window.location.reload()} className="w-full bg-blue-900 text-white py-8 rounded-[2.5rem] font-black text-4xl mt-12 shadow-2xl hover:bg-blue-800 transition-colors">إعادة الدرس والاختبار</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* شريط التحكم */}
      {!showResult && (
        <footer className="mt-14 flex justify-between items-center bg-gray-50 p-10 rounded-[3.5rem] border-2 border-gray-200 shadow-inner">
          <button 
            onClick={() => router.push('/lessons')} 
            className="bg-red-500 text-white px-12 py-5 rounded-[2rem] font-black text-3xl hover:bg-red-600 shadow-xl active:scale-95 transition-all"
          >
            خروج للدروس
          </button>
          <div className="flex gap-8">
            <button onClick={() => setStep(prev => prev - 1)} disabled={step === 1} className={`px-12 py-5 rounded-[2rem] font-black text-3xl transition-all ${step === 1 ? 'bg-gray-200 text-gray-400' : 'bg-white border-[6px] border-blue-600 text-blue-600 hover:bg-blue-50 shadow-lg'}`}>السابق</button>
            <button onClick={() => setStep(prev => prev + 1)} disabled={step === 4} className={`px-12 py-5 rounded-[2rem] font-black text-3xl transition-all shadow-xl active:scale-95 ${step === 4 ? 'bg-gray-200 text-gray-400' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
              {step === 3 ? 'ابدأ الاختبار' : 'التالي'}
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}