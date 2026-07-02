import React from 'react';

export const LoadingSkeleton: React.FC<{ type: 'matches' | 'standings' | 'details' }> = ({ type }) => {
  if (type === 'standings') {
    return (
      <div className="bg-white rounded-2xl border border-zinc-100 p-6 animate-pulse" dir="rtl">
        <div className="h-6 bg-zinc-200 rounded-lg w-1/4 mb-6"></div>
        <div className="space-y-4">
          <div className="flex justify-between items-center border-b border-zinc-100 pb-2">
            <div className="h-4 bg-zinc-200 rounded w-1/12"></div>
            <div className="h-4 bg-zinc-200 rounded w-3/12"></div>
            <div className="flex gap-4 w-4/12 justify-end">
              <div className="h-4 bg-zinc-200 rounded w-8"></div>
              <div className="h-4 bg-zinc-200 rounded w-8"></div>
              <div className="h-4 bg-zinc-200 rounded w-8"></div>
              <div className="h-4 bg-zinc-200 rounded w-8"></div>
            </div>
          </div>
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex justify-between items-center py-2 border-b border-zinc-50">
              <div className="h-5 bg-zinc-100 rounded w-1/12"></div>
              <div className="flex items-center gap-2 w-3/12">
                <div className="h-6 w-6 bg-zinc-200 rounded-full"></div>
                <div className="h-4 bg-zinc-100 rounded w-16"></div>
              </div>
              <div className="flex gap-4 w-4/12 justify-end">
                <div className="h-4 bg-zinc-100 rounded w-8"></div>
                <div className="h-4 bg-zinc-100 rounded w-8"></div>
                <div className="h-4 bg-zinc-100 rounded w-8"></div>
                <div className="h-4 bg-zinc-200 rounded w-8"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'details') {
    return (
      <div className="bg-white rounded-2xl border border-zinc-100 p-6 animate-pulse" dir="rtl">
        <div className="flex justify-between items-center pb-6 border-b border-zinc-100">
          <div className="h-4 bg-zinc-200 rounded w-16"></div>
          <div className="h-6 bg-zinc-200 rounded w-32"></div>
          <div className="h-4 bg-zinc-200 rounded w-16"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
          <div className="space-y-4">
            <div className="h-5 bg-zinc-200 rounded w-2/3 mb-4"></div>
            {[...Array(11)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="h-6 w-6 bg-zinc-200 rounded-full"></div>
                <div className="h-4 bg-zinc-100 rounded w-32"></div>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <div className="h-5 bg-zinc-200 rounded w-2/3 mb-4"></div>
            {[...Array(11)].map((_, i) => (
              <div key={i} className="flex items-center gap-3 justify-end">
                <div className="h-4 bg-zinc-100 rounded w-32"></div>
                <div className="h-6 w-6 bg-zinc-200 rounded-full"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" dir="rtl">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="bg-white rounded-2xl border border-zinc-100 p-5 shadow-sm animate-pulse flex flex-col justify-between h-48">
          {/* Header */}
          <div className="flex justify-between items-center">
            <div className="h-4 bg-zinc-200 rounded w-1/3"></div>
            <div className="h-4 bg-zinc-200 rounded w-1/4"></div>
          </div>
          
          {/* Main Teams Match Section */}
          <div className="flex items-center justify-between my-4">
            {/* Team Home */}
            <div className="flex flex-col items-center gap-2 w-1/3">
              <div className="h-12 w-12 bg-zinc-200 rounded-full"></div>
              <div className="h-3 bg-zinc-100 rounded w-16"></div>
            </div>

            {/* Score / Status */}
            <div className="flex flex-col items-center gap-1 w-1/3">
              <div className="h-8 bg-zinc-200 rounded w-12"></div>
              <div className="h-3 bg-zinc-100 rounded w-8"></div>
            </div>

            {/* Team Away */}
            <div className="flex flex-col items-center gap-2 w-1/3">
              <div className="h-12 w-12 bg-zinc-200 rounded-full"></div>
              <div className="h-3 bg-zinc-100 rounded w-16"></div>
            </div>
          </div>

          {/* Footer details */}
          <div className="h-4 bg-zinc-50 border-t border-zinc-50 pt-2 flex justify-between items-center">
            <div className="h-3 bg-zinc-200 rounded w-1/4"></div>
            <div className="h-3 bg-zinc-200 rounded w-1/4"></div>
          </div>
        </div>
      ))}
    </div>
  );
};
