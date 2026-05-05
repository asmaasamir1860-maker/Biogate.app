"use client";
import React from 'react';

export default function ReproductionPage() {
  
  // 1. هنا مصفوفة الدروس: أضيفي روابط صوركِ داخل خانة image لكل درس
  const lessons = [
    {
      id: 1,
      title: "الموضوع الأول: مفهوم التكاثر وأهميته",
      objective: "أن يستنتج الطالب الهدف الأساسي من عملية التكاثر في الكائنات الحية.",
      content: "هو عملية حيوية يقوم فيها الكائن الحي بإنتاج أفراد جديدة من نفس نوعه مما يضمن استمراره وحمايته من الانقراض. وتنتقل فيه الصفات الوراثية من الآباء إلى الأبناء.",
      badge: "أساسيات",
      // --- 👇 ضعي رابط الصورة هنا للدرس الأول ---
      image: "/images/repro-intro.jpeg" 
    },
    {
      id: 2,
      title: "الموضوع الثاني: التكاثر اللاجنسي (اللا تزاوجي)",
      objective: "أن يعدد الطالب صور وخصائص التكاثر اللاجنسي.",
      content: "يحدث في الكائنات وحيدة الخلية (مثل الأميبا والبكتيريا) وبعض عديدة الخلايا (مثل نجم البحر). يعتمد على فرد أبوي واحد وعلى الانقسام الميتوزي.",
      badge: "صور التكاثر",
      // --- 👇 ضعي رابط الصورة هنا للدرس الثاني ---
      image: "/images/asexual.jpeg"
    },
    {
      id: 3,
      title: "الموضوع الثالث: التكاثر الجنسي والتنوع الوراثي",
      objective: "أن يفرق الطالب بين التكاثر الجنسي واللاجنسي ويشرح ظاهرة العبور.",
      content: "عملية تشترك فيها فردين (ذكر وأنثى) لإنتاج أفراد تجمع بين صفات الفردين الأبويين. يعتمد كلياً على الانقسام الميوزي لضمان التنوع الوراثي.",
      badge: "التنوع الوراثي",
      // --- 👇 ضعي رابط الصورة هنا للدرس الثالث ---
      image: "/images/sexual.jpeg"
    }
  ];

  // 2. هذا هو "مكان الكود" المسؤول عن شكل الصورة (مربعة، بحدود زرقاء، وظل أنيق)
  const LessonImage = ({ src, alt }) => (
    <div className="w-full md:w-72 aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white ring-2 ring-blue-100 bg-gray-100 flex items-center justify-center flex-shrink-0">
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
        onError={(e) => { 
          // إذا لم يجد الصورة، سيعرض هذا المربع الرمادي لكي لا يخرب التصميم
          e.target.src = "https://via.placeholder.com/400x400?text=مكان+الصورة"; 
        }}
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* العبارة التمهيدية */}
        <div className="bg-blue-50 border-r-8 border-blue-600 p-8 mb-16 rounded-2xl shadow-sm">
          <p className="text-2xl md:text-3xl text-blue-900 leading-relaxed font-bold italic">
            "يتميز الكائن الحي بقدرته على التكاثر بهدف استمرار نوعه.."
          </p>
        </div>

        {/* عنوان الوحدة */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-black text-blue-800 mb-4 tracking-tight">وحدة التكاثر في الكائنات الحية</h1>
          <div className="h-1.5 w-32 bg-blue-600 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-500 text-xl font-medium">منهج العلوم - الصف الثالث الإعدادي</p>
        </div>

        {/* قائمة الدروس مع الصور */}
        <div className="grid gap-12">
          {lessons.map((lesson) => (
            <div key={lesson.id} className="bg-white rounded-[2.5rem] shadow-xl border-r-[12px] border-blue-500 p-8 md:p-10 hover:shadow-2xl transition-all flex flex-col md:flex-row items-center gap-12">
              
              {/* قسم النصوص (يمين) */}
              <div className="flex-grow text-right w-full">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-3xl font-bold text-gray-800">{lesson.title}</h2>
                  <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-2xl text-sm font-black">
                    {lesson.badge}
                  </span>
                </div>
                
                <div className="mb-6 bg-blue-50/50 p-5 rounded-2xl border-r-4 border-blue-200">
                  <h4 className="text-blue-700 font-bold mb-2 flex items-center gap-2">
                    <span>🎯</span> الهدف من الدرس:
                  </h4>
                  <p className="text-gray-700 text-lg italic leading-relaxed pr-2">
                    {lesson.objective}
                  </p>
                </div>

                <div className="mb-10">
                  <h4 className="text-green-600 font-bold mb-3 flex items-center gap-2 text-xl">
                    <span>📖</span> المحتوى التعليمي:
                  </h4>
                  <p className="text-gray-600 leading-relaxed text-xl font-medium">
                    {lesson.content}
                  </p>
                </div>

                <button className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 hover:shadow-lg active:scale-95 transition-all w-full md:w-auto">
                  ابدأ عرض الدرس الآن
                </button>
              </div>

              {/* قسم الصورة المطور (يسار) */}
              <LessonImage src={lesson.image} alt={lesson.title} />

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}