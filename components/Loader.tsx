import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 p-8 bg-white rounded-2xl shadow-2xl border border-slate-200">
      <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
      <h2 className="text-2xl font-semibold text-slate-700">Weaving Your Words...</h2>
      <p className="text-slate-500">Generating images and clues, please wait.</p>
    </div>
  );
};

export default Loader;