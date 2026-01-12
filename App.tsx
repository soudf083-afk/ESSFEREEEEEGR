
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import QuranCompetitions from './components/QuranCompetitions';
import RecitationRoom from './components/RecitationRoom';
import QuranBrowser from './components/QuranBrowser';
import RecitersList from './components/RecitersList';
import AzkarList from './components/AzkarList';
import JourneyMap from './components/JourneyMap';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'journey':
        return <JourneyMap />;
      case 'competitions':
        return <QuranCompetitions />;
      case 'recite':
        return <RecitationRoom />;
      case 'library':
        return <QuranBrowser />;
      case 'reciters':
        return <RecitersList />;
      case 'azkar':
        return <AzkarList />;
      case 'profile':
        return (
          <div className="p-8 max-w-2xl mx-auto space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
              <div className="w-24 h-24 bg-emerald-100 rounded-full mx-auto mb-4 flex items-center justify-center text-emerald-600 text-3xl font-bold">س</div>
              <h3 className="text-2xl font-bold">سعود فهد</h3>
              <p className="text-slate-500">حافظ في رحلة مدينة النور</p>
              <div className="mt-6 flex justify-center gap-4">
                 <div className="bg-slate-50 px-4 py-2 rounded-xl text-sm font-medium">مستوى متوسط</div>
                 <div className="bg-slate-50 px-4 py-2 rounded-xl text-sm font-medium">70% إنجاز</div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-bold text-slate-800">الأوسمة المحققة</h4>
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="aspect-square bg-white border border-slate-100 rounded-2xl flex flex-col items-center justify-center gap-2 p-2">
                    <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-500">⭐</div>
                    <span className="text-[10px] font-bold text-slate-600 text-center">وسام الفجر {i}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div className="animate-in fade-in duration-500">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
