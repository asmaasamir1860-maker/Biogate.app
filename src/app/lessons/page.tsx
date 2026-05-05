"use client";
import React from 'react';
import Link from 'next/link';

export default function ReproductionLessons() {
  // المحتوى مستخرج من ملف تحليل المحتوى (درس التكاثر)
  const lessons = [
    { 
      id: "intro-reproduction", 
      title: "الدرس الأول", 
      sub: "مفهوم التكاثر وأهدافه", 
      icon: "✨", 
      desc: "لماذا تتكاثر الكائنات الحية؟ استكشف أهمية الحفاظ على النوع وحمايته من الانقراض." 
    },
    { 
      id: "asexual-reproduction", 
      title: "الدرس الثاني", 
      sub: "التكاثر اللاجنسي", 
      icon: "🧬", 
      desc: "رحلة في عالم الانقسام الميتوزي، التبرعم، التجدد، والأبواغ في الكائنات البسيطة." 
    },
    { 
      id: "sexual-reproduction", 
      title: "الدرس الثالث", 
      sub: "التكاثر الجنسي", 
      icon: "🌸", 
      desc: "كيف يحدث التنوع الوراثي؟ اكتشف دور الانقسام الميوزي والعبور في خلق صفات جديدة." 
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5EEFF] p-8 md:p-16 text-right font-sans" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16">
          <h1 className="text-7xl font-black text-[#4A1D75] mb-4 drop-shadow-md">منصة أبطال المستقبل</h1>
          <p className="text-2xl text-[#7B44B3] font-bold italic text-center">مع ميس أسماء سمير.. العلوم أسهل وأمتع ✨</p>
          <div className="w-80 h-3 bg-[#A855F7] mx-auto rounded-full mt-6 shadow-sm"></div>
        </header>

{/* بداية قسم المقارنة التفاعلي */}
<div className="grid md:grid-cols-2 gap-8 mb-16" dir="rtl">
  <div className="bg-white p-8 rounded-3xl border-b-8 border-blue-400 shadow-xl hover:transform hover:-translate-y-2 transition-all">
    <div className="text-4xl mb-4">🌸</div>
    <h3 className="text-2xl font-bold text-blue-700 mb-4">التكاثر الجنسي</h3>
    <p className="text-gray-600 leading-relaxed">
      يعتمد على وجود فردين (ذكر وأنثى) لإنتاج أفراد تجمع بين صفات الأبوين، مما يساعد على التكيف مع البيئة.
    </p>
  </div>

  <div className="bg-white p-8 rounded-3xl border-b-8 border-emerald-400 shadow-xl hover:transform hover:-translate-y-2 transition-all">
    <div className="text-4xl mb-4">🌿</div>
    <h3 className="text-2xl font-bold text-emerald-700 mb-4">التكاثر اللاجنسي</h3>
    <p className="text-gray-600 leading-relaxed">
      يتم من خلال فرد واحد فقط، وتكون الأفراد الناتجة نسخة طبق الأصل من الفرد الأبوي (مثل الانشطار أو التبرعم).
    </p>
  </div>
</div>

{/* قسم اختبر معلوماتك */}
<div className="bg-[#A855F7] bg-opacity-10 p-6 rounded-3xl border-2 border-dashed border-[#A855F7] mb-12 text-center">
  <h4 className="text-[#A855F7] font-bold text-xl mb-3">🤔 سؤال سريع للطالب:</h4>
  <p className="text-gray-900">أي نوع من التكاثر يؤدي إلى تنوع وراثي أكبر؟</p>
  <button className="mt-4 bg-[#A855F7] text-white px-6 py-2 rounded-full hover:bg-purple-700 transition" onClick={() => alert('الإجابة الصحيحة هي: التكاثر الجنسي بسبب ظاهرة العبور!')}>
    اضغط لمعرفة الإجابة
  </button>
</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {lessons.map((lesson) => (
            <div key={lesson.id} className="bg-white border-2 border-[#E9D5FF] p-10 rounded-[60px] shadow-2xl flex flex-col items-center hover:scale-105 transition-all">
              <div className="w-24 h-24 bg-[#F3E8FF] rounded-full flex items-center justify-center text-5xl mb-6 border-2 border-[#D8B4FE] shadow-inner text-[#7B44B3]">
                {lesson.icon}
              </div>
              {/* --- قسم أمثلة الكائنات الحية --- */}
<div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6" dir="rtl">
  <div className="bg-white p-6 rounded-2xl shadow-md border-t-4 border-blue-500 text-center">
    <div className="text-4xl mb-2">🦠</div>
    <h4 className="font-bold text-xl mb-2 text-blue-700">الأميبا</h4>
    <p className="text-gray-600">مثال حي للتكاثر اللاجنسي عن طريق الانشطار الثنائي.</p>
  </div>

  <div className="bg-white p-6 rounded-2xl shadow-md border-t-4 border-green-500 text-center">
    <div className="text-4xl mb-2">🍄</div>
    <h4 className="font-bold text-xl mb-2 text-green-700">فطر الخميرة</h4>
    <p className="text-gray-600">يتكاثر لاجنسياً بظهور بروز صغير يسمى "البرعم".</p>
  </div>

  <div className="bg-white p-6 rounded-2xl shadow-md border-t-4 border-pink-500 text-center">
    <div className="text-4xl mb-2">🐘</div>
    <h4 className="font-bold text-xl mb-2 text-pink-700">الحيوانات الراقية</h4>
    <p className="text-gray-600">تتكاثر جنسياً لإنتاج أفراد تجمع صفات الأب والأم.</p>
  </div>
</div>

              <h2 className="text-4xl font-black text-[#4A1D75] mb-3 text-center">
                {lesson.title}
              </h2>
              
              <h3 className="text-2xl font-black text-[#9333EA] mb-6 text-center border-b-4 border-[#F5EEFF] pb-2 w-full">
                {lesson.sub}
              </h3>
              
              <p className="text-[#3B0764] mb-10 h-28 text-xl font-bold leading-relaxed text-center px-2">
                {lesson.desc}
              </p>
              
              <Link href={`/lessons/${lesson.id}`} className="w-full mt-auto">
                <button className="w-full bg-[#7C3AED] text-white py-5 rounded-3xl text-2xl font-black shadow-lg hover:bg-[#6D28D9] cursor-pointer transition-colors border-b-8 border-[#4C1D95] active:border-b-0 active:translate-y-2">
                  ابدأ الدرس الآن 🚀
                </button>
              </Link>
            </div>
          ))}
        </div>
        
        <footer className="mt-20 text-center">
          <p className="text-[#7B44B3] font-bold text-lg">كل التوفيق لطلابي المبدعين 💜</p>
        </footer>
        
      </div>
    </div>
  );
}