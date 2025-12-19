
import React from 'react';
import { RoadmapData } from '../types';

interface RoadmapCardProps {
  data: RoadmapData;
}

export const RoadmapCard: React.FC<RoadmapCardProps> = ({ data }) => {
  return (
    <div className="flex flex-col gap-6 text-sm md:text-base w-full max-w-2xl py-2">
      {/* Header Section */}
      <div 
        className="relative overflow-hidden rounded-2xl bg-indigo-50 p-6 border border-indigo-100 animate-reveal"
        style={{ animationDelay: '100ms' }}
      >
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
          </svg>
        </div>
        <h2 className="text-2xl font-extrabold text-indigo-900 mb-2">
          {data.skill}
        </h2>
        <p className="text-indigo-700 leading-relaxed font-medium">
          {data.overview}
        </p>
      </div>

      {/* Prerequisites Chip */}
      <div 
        className="flex items-center gap-3 animate-reveal"
        style={{ animationDelay: '200ms' }}
      >
        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider">
          Prerequisites
        </span>
        <span className="text-gray-700 font-semibold">{data.prerequisites}</span>
      </div>

      {/* Learning Path - Timeline View */}
      <div className="space-y-0">
        <h3 
          className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 animate-reveal"
          style={{ animationDelay: '300ms' }}
        >
          <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">🛤️</span>
          The Learning Journey
        </h3>
        <div className="relative ml-4 border-l-2 border-dashed border-indigo-200 pl-8 space-y-8">
          {data.learningPath.map((step, idx) => (
            <div 
              key={idx} 
              className="relative group animate-reveal"
              style={{ animationDelay: `${400 + (idx * 100)}ms` }}
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-white border-4 border-indigo-600 shadow-sm group-hover:scale-125 transition-transform"></div>
              
              <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <h4 className="font-bold text-indigo-900 mb-1">{step.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tools & Projects Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
        <div 
          className="bg-slate-50 rounded-2xl p-5 border border-slate-100 animate-reveal"
          style={{ animationDelay: `${500 + (data.learningPath.length * 100)}ms` }}
        >
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-indigo-600">🛠️</span> Core Toolkit
          </h3>
          <div className="flex flex-wrap gap-2">
            {data.tools.map((tool, idx) => (
              <span key={idx} className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-sm">
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div 
          className="bg-slate-50 rounded-2xl p-5 border border-slate-100 animate-reveal"
          style={{ animationDelay: `${600 + (data.learningPath.length * 100)}ms` }}
        >
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-indigo-600">🚀</span> Build These
          </h3>
          <div className="space-y-2">
            {data.projects.map((proj, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                {proj}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Details */}
      <div 
        className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-lg animate-reveal"
        style={{ animationDelay: `${700 + (data.learningPath.length * 100)}ms` }}
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-white/20 backdrop-blur-sm">
            <span className="text-xl">⏱️</span>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider opacity-80">Estimated Time</p>
            <p className="font-bold text-lg">{data.estimatedTime}</p>
          </div>
        </div>
        <div className="h-px w-full sm:h-8 sm:w-px bg-white/20"></div>
        <div className="flex-1 text-center sm:text-right px-2">
          <p className="italic font-medium text-sm">" {data.motivation} "</p>
        </div>
      </div>
    </div>
  );
};
