"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AsexualReproduction() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const stepImages = {
    1: "/images/4.jpeg", 
    2: "/images/5.jpeg",  
    3: "/images/6.jpeg",      
  };

  const questions = [
    { q: "يحدث التكاثر بالانشطار الثنائي في كائن مثل...", options: ["الأميبا", "الهيدرا", "نجم البحر", "عفن الخبز"], a: "الأميبا" },
    { q: "أي من الصور التالية يختفي فيها الفرد الأبوي تماماً؟", options: ["التبرعم", "التجدد", "الانشطار الثنائي", "التكاثر الخضري"], a: "الانشطار الثنائي" },
    { q: "يتكاثر فطر الخميرة عن طريق...", options: ["الأبواغ", "التبرعم", "التجدد", "الانشطار"], a: "التبرعم" },
    { q: "يعتمد التكاثر اللاجنسي بشكل أساسي على الانقسام...", options: ["الميوزي", "الميتوزي", "الاختزالي", "الثنائي"], a: "الميتوزي" },
    { q: "يشترط في التجدد بنجم البحر احتواء الجزء المقطوع على...", options: ["ذراع واحد", "المادة الوراثية", "القرص الوسطي", "قشرة خارجية"], a: "القرص الوسطي" }
  ];

  const handleAnswer = (selected) => {
    const isCorrect = selected === questions[currentQuiz].a;
    if (isCorrect) setScore(score + 1);
    if (currentQuiz + 1 < questions.length) {
      setCurrentQuiz(currentQuiz + 1);
    } else {
      setShowResult(true);
    }
  };

  const StepImage = ({ src, alt }) => (
    <div className="max-w-md mx-auto w-full aspect-square my-6 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-emerald-100 bg-white flex items-center justify-center">
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-fill transition-transform duration-500 hover:scale-105" 
        style={{ imageRendering: 'auto' }}
        onError={(e) => { e.target.src = "https://via.placeholder.com/500x500?text=Image+Not+Found"; }}
      />
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-10 dir-rtl text-right bg-white min-h-screen flex flex-col shadow-2xl border-t-[16px] border-emerald-600 rounded-[3rem]" dir="rtl">
      
      <div className="flex-grow overflow-y-auto px-6">
        
        {/* الصفحة الأولى: المقدمة */}
        {step === 1 && (
          <div className="space-y-12 animate-in fade-in duration-500">
            <header className="bg-emerald-600 text-white p-12 rounded-[3.5rem] shadow-xl text-center">
              <h1 className="text-5xl md:text-6xl font-black italic underline decoration-yellow-300 mb-6">خصائص التكاثر اللاجنسي</h1>
              <p className="text-2xl md:text-3xl font-bold opacity-95">الهدف: أن يعدد الطالب الخصائص المميزة للتكاثر اللاجنسي</p>
            </header>
            
            <div className="p-10 bg-emerald-50 rounded-[3rem] border-r-[16px] border-emerald-500 shadow-md">
              <h2 className="text-4xl font-black mb-8 text-emerald-900 underline decoration-emerald-200">أين يحدث التكاثر اللاجنسي؟</h2>
              <p className="text-3xl md:text-4xl leading-[1.8] font-medium text-gray-800">تحدث عملية التكاثر اللاجنسي في جميع الكائنات الحية وحيدة الخلية مثل: <span className="text-emerald-700 font-black">(الاميبا - البكتريا - فطر الخميرة).</span></p>
              <p className="text-3xl md:text-4xl leading-[1.8] mt-6 font-medium text-gray-700">كما تحدث في بعض الكائنات الحية عديدة الخلايا مثل: <span className="text-emerald-700 font-black">(نجم البحر - الهيدرا).</span></p>
            </div>

            <StepImage src={stepImages[1]} alt="كائنات وحيدة وعديدة الخلايا" />

            <div className="p-12 bg-white border-[8px] border-emerald-50 rounded-[4rem] shadow-inner">
              <h2 className="text-4xl font-black mb-10 text-emerald-800 underline decoration-emerald-200 italic">الخصائص العامة:</h2>
              <ul className="list-decimal list-inside space-y-8 text-3xl font-bold text-gray-800 leading-relaxed">
                <li>يتم عن طريق كائن حي واحد يطلق علية <span className="text-emerald-600">الفرد الأبوي</span>.</li>
                <li>لا يتطلب وجود أجهزة أو تراكيب متخصصة في الكائن.</li>
                <li>يعتمد علي حدوث <span className="text-blue-600">الانقسام الميتوزي</span>.</li>
                <li>يحافظ علي التركيب الوراثي (الأفراد مطابقة تماماً للأصل).</li>
              </ul>
            </div>
          </div>
        )}

        {/* الصفحة الثانية: الصور (1) */}
        {step === 2 && (
          <div className="space-y-12 animate-in slide-in-from-left duration-500">
            <header className="bg-emerald-600 text-white p-12 rounded-[3.5rem] shadow-xl text-center">
              <h1 className="text-5xl md:text-6xl font-black italic underline decoration-yellow-300">صور التكاثر اللاجنسي (1)</h1>
              <p className="mt-4 text-2xl font-bold opacity-90 italic">الانشطار الثنائي والتبرعم</p>
            </header>

            <StepImage src={stepImages[2]} alt="الانشطار الثنائي والتبرعم" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="p-10 bg-blue-50 rounded-[3.5rem] border-r-[16px] border-blue-500 shadow-lg">
                <h3 className="text-3xl font-black mb-6 text-blue-900 underline">1: الانشطار الثنائي</h3>
                <p className="text-3xl leading-[1.6] font-bold text-gray-800">تنشطر الخلية إلى خليتين متماثلتين تماماً في الحجم والتركيب، و <span className="text-red-600">يختفي الفرد الأبوي</span> تماماً.</p>
              </div>
              <div className="p-10 bg-orange-50 rounded-[3.5rem] border-r-[16px] border-orange-500 shadow-lg">
                <h3 className="text-3xl font-black mb-6 text-orange-900 underline">2: التبرعم</h3>
                <p className="text-3xl leading-[1.6] font-bold text-gray-800 italic">ينشأ البرعم كبروز جانبي من الخلية الأم، تنقسم النواة ميتوزياً وتهاجر إحدى النواتين للبرعم.</p>
              </div>
            </div>
          </div>
        )}

        {/* الصفحة الثالثة: الصور (2) */}
        {step === 3 && (
          <div className="space-y-12 animate-in slide-in-from-left duration-500">
             <header className="bg-emerald-600 text-white p-12 rounded-[3.5rem] shadow-xl text-center">
              <h1 className="text-5xl md:text-6xl font-black italic underline decoration-yellow-300">صور التكاثر اللاجنسي (2)</h1>
              <p className="mt-4 text-2xl font-bold opacity-90 italic">التجدد، الأبواغ، والتكاثر الخضري</p>
            </header>

            <StepImage src={stepImages[3]} alt="التجدد، الأبواغ، والتكاثر الخضري" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 bg-purple-50 rounded-[3rem] border-t-[12px] border-purple-500 shadow-md text-center">
                <h3 className="text-3xl font-black mb-4 text-purple-900 underline">3: التجدد</h3>
                <p className="text-2xl font-bold leading-relaxed text-gray-800">قدرة الجزء المقطوع على النمو ليعطي كائناً كاملاً جديداً.</p>
              </div>
              <div className="p-8 bg-red-50 rounded-[3rem] border-t-[12px] border-red-500 shadow-md text-center">
                <h3 className="text-3xl font-black mb-4 text-red-900 underline">4: الأبواغ</h3>
                <p className="text-2xl font-bold leading-relaxed text-gray-800">يحدث في الفطريات كعفن الخبز، وتتحمل الجراثيم الظروف القاسية.</p>
              </div>
              <div className="p-8 bg-green-50 rounded-[3rem] border-t-[12px] border-green-500 shadow-md text-center">
                <h3 className="text-3xl font-black mb-4 text-green-900 underline">5: الخضري</h3>
                <p className="text-2xl font-bold leading-relaxed text-gray-800">إنتاج أفراد جديدة من أجزاء النبات المختلفة دون الحاجة لبذور.</p>
              </div>
            </div>
          </div>
        )}

        {/* صفحة الاختبار */}
        {step === 4 && (
          <div className="space-y-10 py-12">
            {!showResult ? (
              <div className="bg-gray-50 p-16 rounded-[4.5rem] shadow-2xl text-center border-[10px] border-dashed border-emerald-300">
                <h2 className="text-4xl font-black text-emerald-800 mb-10 underline italic">اختبر معلوماتك (السؤال {currentQuiz + 1} من 5)</h2>
                <p className="text-4xl md:text-5xl mb-16 font-black text-gray-800 px-8 leading-tight">"{questions[currentQuiz].q}"</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {questions[currentQuiz].options.map((opt) => (
                    <button key={opt} onClick={() => handleAnswer(opt)} className="bg-white p-10 rounded-[3rem] border-[10px] border-gray-100 hover:border-emerald-500 hover:bg-emerald-50 transition-all font-black text-4xl shadow-xl active:scale-95 text-gray-700">{opt}</button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white p-16 rounded-[4.5rem] shadow-2xl border-t-[24px] border-blue-500 text-center animate-in zoom-in duration-300">
                <h2 className="text-7xl font-black mb-10 text-blue-900 underline italic">النتيجة: {score} من 5</h2>
                {score === 5 && <p className="text-green-600 font-black text-5xl mb-10 italic">أحسنتِ يا أسماء! علامة كاملة 🏆</p>}
                <button onClick={() => window.location.reload()} className="w-full bg-gray-900 text-white py-10 rounded-[3rem] font-black text-5xl mt-12 shadow-2xl hover:bg-gray-800 transition-colors">إعادة دراسة الدرس والاختبار</button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* أزرار التنقل السفلى */}
      {!showResult && (
        <footer className="mt-16 flex justify-between items-center bg-gray-50 p-10 rounded-[4rem] border-4 border-gray-200 shadow-inner">
          {/* تم تعديل مسار التوجيه هنا إلى /lessons */}
          <button 
            onClick={() => router.push('/lessons')} 
            className="bg-red-500 text-white px-16 py-6 rounded-[2.5rem] font-black text-4xl hover:bg-red-600 shadow-xl active:scale-95 transition-all"
          >
            خروج للدروس
          </button>
          <div className="flex gap-10">
            <button onClick={() => setStep(prev => prev - 1)} disabled={step === 1} className={`px-16 py-6 rounded-[2.5rem] font-black text-4xl transition-all ${step === 1 ? 'bg-gray-200 text-gray-400' : 'bg-white border-[8px] border-emerald-600 text-emerald-600 hover:bg-emerald-50 shadow-lg'}`}>السابق</button>
            <button onClick={() => setStep(prev => prev + 1)} disabled={step === 4} className={`px-16 py-6 rounded-[2.5rem] font-black text-4xl transition-all shadow-xl active:scale-95 ${step === 4 ? 'bg-gray-200 text-gray-400' : 'bg-blue-600 text-white hover:bg-emerald-700'}`}>{step === 3 ? 'ابدأ الاختبار' : 'التالي'}</button>
          </div>
        </footer>
      )}
    </div>
  );
}