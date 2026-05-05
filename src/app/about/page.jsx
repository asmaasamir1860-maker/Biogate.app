import React from 'react';

const HorizontalSageGreenStudentCard = () => {
  return (
    <div className="min-h-screen bg-[#fafaf8] p-8 flex flex-col items-center justify-center font-sans" dir="rtl">
      
      {/* رأس الصفحة: النص التعريفي حول منصة BioGate */}
      <div className="text-center mb-12 max-w-4xl">
        <h1 className="text-5xl font-black text-[#2d4a22] mb-6">حول منصة BioGate</h1>
        <p className="text-2xl text-gray-600 leading-relaxed font-medium">
          منصة تعليمية متخصصة في تبسيط مفاهيم الأحياء لطلاب المرحلة الإعدادية. 
          نهدف إلى تقديم محتوى علمي رصين باستخدام أحدث التقنيات التفاعلية لتعزيز الفهم والابتكار.
        </p>
      </div>

      {/* بطاقة التعريف الأفقية - تم تغميق اللون لدرجة الميرمية/الزيتي الفاتح المريح */}
      <div className="w-full max-w-[900px] bg-[#dce6d5] rounded-[40px] shadow-2xl border border-[#cbd5c3] overflow-hidden flex flex-col">
        
        {/* الجزء العلوي (Header) بلون أعمق للتباين الاحترافي */}
        <div className="bg-[#ccd9c4] py-10 border-b border-[#b9c9af] text-center relative">
          <span className="absolute right-10 top-8 text-6xl opacity-20">🧬</span>
          <h2 className="text-[#2d4a22] text-4xl font-black">بطاقة تعريف الطالبة</h2>
          <div className="w-24 h-2 bg-[#4a6d41] mx-auto mt-4 rounded-full opacity-40"></div>
        </div>

        {/* محتوى البيانات - عرض أفقي متناسق */}
        <div className="flex flex-col md:flex-row items-center p-12 md:p-16 gap-16">
          
          {/* الجانب الأيمن: بيانات الطالبة */}
          <div className="flex-1 space-y-12 w-full">
            
            {/* إعداد الطالبة */}
            <div className="relative pr-8">
              <div className="absolute right-0 top-0 bottom-0 w-2.5 bg-[#4a6d41] rounded-full"></div>
              <p className="text-[#3a5a40] text-xl font-bold mb-3">إعداد الطالبة:</p>
              <h3 className="text-4xl font-black text-gray-900 leading-tight">
                أسماء سمير إبراهيم الطوخي
              </h3>
            </div>

            {/* القسم والشعبة */}
            <div className="relative pr-8">
              <div className="absolute right-0 top-0 bottom-0 w-2.5 bg-[#8da080] rounded-full"></div>
              <p className="text-[#3a5a40] text-xl font-bold mb-3">القسم والشعبة:</p>
              <p className="text-2xl font-bold text-gray-800">
                تكنولوجيا التعليم / معلم حاسب
              </p>
            </div>

          </div>

          {/* الجانب الأيسر: الإشراف */}
          <div className="w-full md:w-[350px] flex flex-col items-center border-t md:border-t-0 md:border-r-2 border-dashed border-[#b3c1aa] pt-10 md:pt-0 md:pr-12">
            <div className="text-center w-full">
              <p className="text-gray-500 text-sm font-black uppercase tracking-[0.3em] mb-6 italic">تحت إشراف</p>
              <div className="bg-white/90 py-6 px-8 rounded-[30px] border border-white shadow-md">
                <p className="text-3xl font-black text-[#1b4332]">
                  د. أمل حسان
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* تذييل البطاقة */}
        <div className="bg-[#ccd9c4] py-6 text-center border-t border-[#b9c9af]">
          <p className="text-[#2d4a22] text-xl font-black">
            كلية التربية النوعية - قسم تكنولوجيا التعليم
          </p>
        </div>

      </div>
    </div>
  );
};

export default HorizontalSageGreenStudentCard;