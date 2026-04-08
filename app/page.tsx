import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#333] font-sans selection:bg-[#c5a059] selection:text-white" dir="rtl">
      {/* Top Contact Bar */}
      <div className="bg-[#f8f9fa] py-2 px-10 text-[12px] flex justify-between items-center border-b border-gray-100 text-gray-500 tracking-wide">
        <div className="flex gap-8">
          <span className="flex items-center gap-2">📍 الدمام - حي العزيزية - طريق الخليج</span>
          <span className="flex items-center gap-2" dir="ltr">📞 +966 13 899 1650</span>
        </div>
        <div className="font-bold hover:text-[#c5a059] cursor-pointer">ENGLISH</div>
      </div>

      {/* Navigation */}
      <nav className="py-6 px-10 flex justify-between items-center bg-white/90 backdrop-blur-md sticky top-0 z-50">
        <div className="text-2xl font-light tracking-[0.2em] text-[#1e3a5f]">
          FACE <span className="font-bold text-[#c5a059]">TEAM</span>
        </div>
        <div className="hidden lg:flex gap-10 text-[13px] font-semibold uppercase tracking-widest text-[#1e3a5f]">
          <span className="hover:text-[#c5a059] transition-colors cursor-pointer">الرئيسية</span>
          <span className="hover:text-[#c5a059] transition-colors cursor-pointer">عن العيادة</span>
          <span className="hover:text-[#c5a059] transition-colors cursor-pointer">خدماتنا</span>
          <span className="hover:text-[#c5a059] transition-colors cursor-pointer">الأطباء</span>
        </div>
        <a href="tel:966138991650" className="border-2 border-[#1e3a5f] text-[#1e3a5f] px-7 py-2 text-xs font-bold hover:bg-[#1e3a5f] hover:text-white transition-all duration-300">
          حجز موعد
        </a>
      </nav>

      {/* Hero Section with Image Background */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2000" 
            alt="Modern Dental Clinic" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white"></div>
        </div>

        <div className="text-center z-10 px-6">
          <h1 className="text-6xl md:text-8xl font-extralight text-[#1e3a5f] mb-8 leading-tight">
            ابتسامة <span className="font-bold text-[#c5a059]">تليق بك</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-500 text-lg md:text-xl font-light leading-relaxed mb-12">
            نجمع بين الخبرة الطبية والتقنيات الحديثة لنمنحكم ابتسامة مشرقة في قلب الدمام.
          </p>
          <div className="flex flex-col md:flex-row gap-5 justify-center">
            <button className="bg-[#1e3a5f] text-white px-12 py-4 text-sm font-bold tracking-widest hover:bg-[#c5a059] transition-all shadow-xl">
              استكشف الخدمات
            </button>
            <a href="https://maps.app.goo.gl/XZNxoz1K7VoJVtCU7" target="_blank" className="bg-white border border-gray-200 text-gray-500 px-12 py-4 text-sm font-bold tracking-widest hover:border-[#1e3a5f] transition-all">
              موقعنا في الدمام
            </a>
          </div>
        </div>
      </section>

      {/* Services Section with Professional Icons */}
      <section className="py-32 px-10 max-w-7xl mx-auto">
        <div className="text-right mb-20">
          <h2 className="text-4xl font-light text-[#1e3a5f] mb-4">خدماتنا <span className="font-bold text-[#c5a059]">المتخصصة</span></h2>
          <div className="h-1 w-20 bg-[#c5a059]"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { name: 'تبييض الأسنان', price: '600 ريال', img: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800' },
            { name: 'تنظيف الأسنان', price: '150 ريال', img: 'https://images.unsplash.com/photo-1593059080506-517a33f71ed2?auto=format&fit=crop&q=80&w=800' },
            { name: 'زراعة الأسنان', price: 'تقنيات حديثة', img: 'https://images.unsplash.com/photo-1460672985063-6764ac8b9c74?auto=format&fit=crop&q=80&w=800' }
          ].map((service, i) => (
            <div key={i} className="group bg-white border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500">
              <div className="h-48 overflow-hidden">
                <img src={service.img} alt={service.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-[#1e3a5f] mb-2 group-hover:text-[#c5a059] transition-colors">{service.name}</h3>
                <p className="text-[#c5a059] font-medium mb-4">{service.price}</p>
                <p className="text-gray-400 text-sm leading-relaxed">رعاية طبية متكاملة تضمن لكم أفضل النتائج بأقصى درجات الراحة.</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1e3a5f] text-white py-20 px-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16 border-b border-white/10 pb-16">
          <div>
            <div className="text-xl font-light tracking-[0.2em] mb-6">FACE <span className="font-bold text-[#c5a059]">TEAM</span></div>
            <p className="text-gray-400 text-sm leading-relaxed">طريق الخليج، حي العزيزية، الدمام 32424. وجهتكم الأولى لجمال وصحة أسنانكم.</p>
          </div>
          <div>
            <h4 className="font-bold text-[#c5a059] mb-6 uppercase tracking-widest text-xs">ساعات العمل</h4>
            <p className="text-gray-400 text-sm mb-2">السبت - الخميس: 1:00 م - 9:00 م</p>
            <p className="text-gray-400 text-sm">الجمعة: مغلق</p>
          </div>
          <div>
            <h4 className="font-bold text-[#c5a059] mb-6 uppercase tracking-widest text-xs">تواصل مباشر</h4>
            <p className="text-gray-400 text-sm mb-2" dir="ltr">+966 13 899 1650</p>
            <p className="text-gray-400 text-sm">info@faceteam.com</p>
          </div>
        </div>
        <div className="text-center mt-10 text-gray-500 text-[10px] tracking-widest uppercase">
          © 2026 Faceteam Dental Clinic. All Rights Reserved.
        </div>
      </footer>
    </main>
  );
}