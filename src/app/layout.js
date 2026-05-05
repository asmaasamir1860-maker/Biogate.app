import "./globals.css";

export const metadata = {
  title: "BioGate - منصة الأحياء التعليمية",
  description: "تعلم التكاثر في الكائنات الحية بطريقة تفاعلية",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      {/* تم إضافة text-lg لزيادة حجم الخط الأساسي للموقع */}
      <body className="antialiased bg-slate-50 text-slate-900 font-sans text-lg">
        <nav className="bg-emerald-600 text-white p-5 shadow-lg">
          <div className="container mx-auto flex justify-between items-center">
            {/* تكبير حجم اللوجو إلى text-3xl */}
            <h1 className="text-3xl font-extrabold tracking-tight">BioGate 🧬</h1>
            
            {/* تكبير حجم نصوص القائمة إلى text-xl */}
            <ul className="flex gap-8 text-xl font-medium">
              <li><a href="/" className="hover:text-emerald-200 transition-colors">الرئيسية</a></li>
              <li><a href="/about" className="hover:text-emerald-200 transition-colors">حول المنصة</a></li>
              <li><a href="/lessons" className="hover:text-emerald-200 transition-colors">الدروس</a></li>
              <li><a href="/exam" className="hover:text-emerald-200 transition-colors">الاختبارات</a></li>
            </ul>
          </div>
        </nav>
        
        <main className="container mx-auto py-10 px-6">
          {children}
        </main>
      </body>
    </html>
  );
}