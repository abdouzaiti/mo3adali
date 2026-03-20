import React, { useState, useMemo } from 'react';
import { Course } from './types';
import CourseRow from './components/CourseRow';

type Language = 'en' | 'fr' | 'ar';

const translations = {
  en: {
    welcome: "Welcome to Mo3adali",
    ready: "Ready to compute your semester performance?",
    start: "Let's Compute",
    developedBy: "Developed by zaiti Abderrahmane",
    designedBy: "Designed by",
    developerName: "zaiti Abderrahmane",
    moduleStack: "Module Stack",
    pushModule: "Push Module",
    kernelData: "Kernel Data",
    prioritySum: "Priority Sum",
    finalMean: "Final Mean Score",
    success: "Validation Success",
    failure: "System Failure",
    title: "Mo3adali",
    reset: "Reset",
    langSelect: "Select Language",
    finalGradeBelow: "Your final grade is at the bottom"
  },
  fr: {
    welcome: "Bienvenue sur Mo3adali",
    ready: "Prêt à calculer vos performances semestrielles ?",
    start: "Commencer",
    developedBy: "Developed by zaiti Abderrahmane",
    designedBy: "Conçu par",
    developerName: "zaiti Abderrahmane",
    moduleStack: "Liste des Modules",
    pushModule: "Ajouter un Module",
    kernelData: "Données de Calcul",
    prioritySum: "Somme des Coeffs",
    finalMean: "Moyenne Finale",
    success: "Validation Réussie",
    failure: "Échec du Système",
    title: "Mo3adali",
    reset: "Réinitialiser",
    langSelect: "Choisir la Langue",
    finalGradeBelow: "Votre moyenne finale est en bas"
  },
  ar: {
    welcome: "مرحباً بك في معدلي",
    ready: "هل أنت مستعد لحساب أدائك الدراسي لهذا الفصل؟",
    start: "ابدأ الحساب",
    developedBy: "Developed by zaiti Abderrahmane",
    designedBy: "تصميم",
    developerName: "زعيطي عبد الرحمن",
    moduleStack: "قائمة المواد",
    pushModule: "إضافة مادة",
    kernelData: "بيانات النتائج",
    prioritySum: "مجموع المعاملات",
    finalMean: "المعدل النهائي",
    success: "تم النجاح",
    failure: "لم يتم النجاح",
    title: "معدلي",
    reset: "إعادة تعيين",
    langSelect: "اختر اللغة",
    finalGradeBelow: "معدلك النهائي في الأسفل"
  }
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [setupStep, setSetupStep] = useState<1 | 0>(1);
  const [courses, setCourses] = useState<Course[]>([]);
  
  const t = translations[lang];
  const isRtl = lang === 'ar';

  const initializeDashboard = () => {
    const defaultCount = 5;
    const initialCourses: Course[] = Array.from({ length: defaultCount }, (_, i) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      examGrade: 0,
      ccGrade: 0,
      coefficient: 1
    }));
    setCourses(initialCourses);
    setSetupStep(0);
  };

  const totals = useMemo(() => {
    let weightedSum = 0;
    let totalCoefficients = 0;

    courses.forEach(course => {
      const isSingleGrade = course.coefficient === 1;
      const moduleAverage = isSingleGrade ? course.examGrade : (course.examGrade * 0.6) + (course.ccGrade * 0.4);
      weightedSum += moduleAverage * (course.coefficient || 0);
      totalCoefficients += (course.coefficient || 0);
    });

    const averageGrade = totalCoefficients > 0 ? weightedSum / totalCoefficients : 0;
    return { averageGrade, totalCoefficients };
  }, [courses]);

  const updateCourse = (id: string, updates: Partial<Course>) => {
    setCourses(courses.map(c => (c.id === id ? { ...c, ...updates } : c)));
  };

  const addCourse = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    setCourses([...courses, { id: newId, name: '', examGrade: 0, ccGrade: 0, coefficient: 1 }]);
  };

  const removeCourse = (id: string) => {
    if (courses.length > 1) {
      setCourses(courses.filter(c => (c.id !== id)));
    }
  };

  if (setupStep === 1) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 relative bg-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-100 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-slate-100 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-md w-full text-center relative z-10">
          <div className="mb-6 inline-flex items-center justify-center w-20 h-20 bg-slate-900 text-cyan-400 rounded-[2rem] shadow-2xl animate-float">
            <i className="fas fa-terminal text-3xl"></i>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-6 header-font tracking-tighter uppercase">
            <span className="text-cyan-600">Mo3</span>adali
          </h1>

          <div className="mb-8 space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest header-font block">
              {t.langSelect}
            </label>
            <div className="flex gap-2 justify-center">
              {(['en', 'fr', 'ar'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-4 py-2 rounded-xl font-bold text-xs transition-all uppercase header-font ${lang === l ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}
                >
                  {l === 'en' ? 'English' : l === 'fr' ? 'Français' : 'العربية'}
                </button>
              ))}
            </div>
          </div>
          
          <div className="bg-slate-50/80 backdrop-blur-sm border border-slate-100 p-8 rounded-[2.5rem] mb-10 shadow-sm">
            <p className={`text-xl text-slate-600 font-medium leading-relaxed ${isRtl ? 'font-arabic' : ''}`} dir={isRtl ? 'rtl' : 'ltr'}>
              {t.welcome}. <br/>
              {t.ready}
            </p>
          </div>

          <button
            onClick={initializeDashboard}
            className="group w-full bg-slate-900 hover:bg-black text-white py-5 rounded-[2rem] font-bold text-xl shadow-xl shadow-slate-900/20 transition-all flex items-center justify-center gap-4 uppercase tracking-widest header-font"
            dir={isRtl ? 'rtl' : 'ltr'}
          >
            {t.start}
            <i className={`fas ${isRtl ? 'fa-chevron-left group-hover:-translate-x-1' : 'fa-chevron-right group-hover:translate-x-1'} transition-transform`}></i>
          </button>
          
          <p className="mt-10 text-[10px] font-bold text-slate-300 uppercase tracking-widest header-font">
            {t.developedBy}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen pb-10 md:pb-24 bg-slate-50 ${isRtl ? 'font-arabic' : ''}`} dir={isRtl ? 'rtl' : 'ltr'}>
      <header className="bg-white/95 backdrop-blur-xl border-b border-slate-200 py-4 md:py-8 px-4 md:px-10 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-row justify-between items-center">
          <div className="flex items-center gap-3 md:gap-6">
            <div className="bg-slate-800 text-white p-2.5 md:p-4 rounded-xl md:rounded-3xl shadow-lg">
              <i className="fas fa-code-branch text-sm md:text-2xl"></i>
            </div>
            <h1 className="text-xl md:text-3xl font-black text-slate-800 leading-none header-font tracking-tighter uppercase">
              <span className="text-cyan-600">Mo3</span>adali
            </h1>
          </div>
          
          <div className="flex items-center gap-4 md:gap-12">
            <button
              onClick={() => setSetupStep(1)}
              className="w-10 h-10 md:w-14 md:h-14 bg-slate-100 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl md:rounded-3xl transition-all flex items-center justify-center border border-slate-200"
              title={t.reset}
            >
              <i className="fas fa-power-off text-sm md:text-xl"></i>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-10 mt-6 md:mt-10">
        <div className="bg-cyan-50 border border-cyan-100 p-4 rounded-2xl flex items-center gap-3 text-cyan-700 shadow-sm animate-pulse">
          <i className="fas fa-info-circle text-lg"></i>
          <p className="font-bold text-sm md:text-base uppercase tracking-wider header-font">
            {(t as any).finalGradeBelow}
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 md:px-10 mt-8 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16">
        {/* Module Stack - Set to order-1 for mobile, lg:order-1 for desktop */}
        <div className="lg:col-span-8 space-y-6 md:space-y-8 order-1 lg:order-1">
          <div className="flex justify-between items-center mb-2 px-1">
            <h2 className="text-xl md:text-3xl font-black text-slate-800 header-font tracking-tighter uppercase">{t.moduleStack}</h2>
            <button
              onClick={addCourse}
              className="bg-slate-900 text-white px-8 md:px-12 py-4 md:py-6 rounded-full font-bold text-xs md:text-sm flex items-center gap-3 md:gap-4 shadow-2xl hover:bg-black transition-all header-font tracking-widest uppercase hover:scale-105 active:scale-95"
            >
              <i className="fas fa-plus text-sm md:text-base"></i>
              {t.pushModule}
            </button>
          </div>

          <div className="space-y-4 md:space-y-6">
            {courses.map((course, index) => (
              <CourseRow
                key={course.id}
                index={index}
                course={course}
                lang={lang}
                updateCourse={updateCourse}
                removeCourse={removeCourse}
              />
            ))}
          </div>
        </div>

        {/* Kernel Data - Set to order-2 for mobile, lg:order-2 for desktop */}
        <div className="lg:col-span-4 space-y-6 md:space-y-10 order-2 lg:order-2">
          <div className="bg-white p-6 md:p-12 rounded-3xl md:rounded-[4rem] lg:sticky lg:top-44 shadow-xl border border-slate-100">
            <h3 className="text-xl md:text-2xl font-black text-slate-800 mb-6 md:mb-10 header-font tracking-tighter uppercase flex items-center gap-3 md:gap-4">
              <i className="fas fa-microchip text-cyan-600"></i>
              {t.kernelData}
            </h3>

            <div className="space-y-4 md:space-y-8">
              <div className="flex justify-between items-center p-4 md:p-6 bg-slate-50 rounded-2xl md:rounded-3xl border border-slate-100">
                <span className="text-slate-500 font-bold uppercase tracking-widest text-[9px] md:text-[10px] header-font">{t.prioritySum}</span>
                <span className="font-black text-slate-800 text-xl md:text-2xl header-font">{totals.totalCoefficients}</span>
              </div>
              
              <div className={`p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border-2 flex flex-col items-center justify-center transition-all duration-500 ${totals.averageGrade >= 10 ? 'bg-green-50/30 border-green-200 shadow-green-100/50' : 'bg-red-50/30 border-red-200 shadow-red-100/50'} shadow-2xl`}>
                <span className="text-[9px] md:text-[10px] font-bold text-slate-400 mb-3 md:mb-4 uppercase tracking-[0.4em] header-font">{t.finalMean}</span>
                <span className={`text-6xl md:text-8xl font-black mb-4 md:mb-6 header-font transition-colors duration-500 ${totals.averageGrade >= 10 ? 'text-green-600' : 'text-red-600'}`}>
                  {totals.averageGrade.toFixed(2)}
                </span>
                <div className={`text-[8px] md:text-[10px] font-bold px-6 md:px-8 py-2 md:py-3 rounded-full uppercase tracking-widest header-font ${totals.averageGrade >= 10 ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'bg-red-600 text-white shadow-lg shadow-red-200'}`}>
                  {totals.averageGrade >= 10 ? t.success : t.failure}
                </div>
              </div>
            </div>
            
            <div className="mt-8 md:mt-14 pt-6 md:pt-8 border-t border-slate-100 text-center">
                <p className="text-[9px] md:text-[10px] font-bold text-slate-300 uppercase tracking-[0.5em] header-font mb-2">{t.designedBy}</p>
                <p className="text-base md:text-lg font-black text-slate-800 tracking-tight">{t.developerName}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;