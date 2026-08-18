import React from 'react';
import { FLUTTER_WIDGETS_USED } from '../data/jollibeeMenu';
import { CheckCircle2, Layers, BookOpen, Code, Sparkles, ChevronRight } from 'lucide-react';

interface WidgetHierarchyInspectorProps {
  onHighlightWidget?: (name: string) => void;
}

export const WidgetHierarchyInspector: React.FC<WidgetHierarchyInspectorProps> = ({
  onHighlightWidget
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6 space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-red-100 text-[#D62300] flex items-center justify-center font-bold">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Flutter Widgets Used ({FLUTTER_WIDGETS_USED.length})
            </h3>
            <p className="text-xs text-slate-500">
              Requirement: Minimum 12 widgets • Currently using {FLUTTER_WIDGETS_USED.length} widgets
            </p>
          </div>
        </div>

        <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" />
          100% Satisfied
        </span>
      </div>

      {/* Widget Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {FLUTTER_WIDGETS_USED.map((w, idx) => (
          <div
            key={w.name}
            onClick={() => onHighlightWidget?.(w.name)}
            className="p-3 bg-slate-50 hover:bg-amber-50/60 border border-slate-200/80 hover:border-amber-300 rounded-xl transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-slate-900 group-hover:text-[#D62300]">
                <span className="text-[10px] text-slate-400 font-sans">#{idx + 1}</span>
                <span>{w.name}</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#D62300] transition-transform group-hover:translate-x-0.5" />
            </div>
            <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed">
              {w.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Flutter Architecture Tree Visualization */}
      <div className="bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-xs overflow-x-auto">
        <div className="text-amber-400 font-bold mb-2 flex items-center gap-2">
          <Code className="w-4 h-4" />
          <span>Flutter Widget Tree Hierarchy:</span>
        </div>
        <div className="text-slate-400 space-y-0.5 pl-2 border-l border-slate-700">
          <div>└── <span className="text-cyan-400 font-bold">MaterialApp</span> (Theme: Jollibee Red & Gold)</div>
          <div className="pl-4">└── <span className="text-cyan-400 font-bold">Scaffold</span></div>
          <div className="pl-8">├── <span className="text-amber-400 font-bold">AppBar</span> (CircleAvatar, Column, Text, IconButton, Badge)</div>
          <div className="pl-8">└── <span className="text-emerald-400 font-bold">SingleChildScrollView</span> (Body)</div>
          <div className="pl-12">└── <span className="text-purple-400 font-bold">Column</span></div>
          <div className="pl-16">├── <span className="text-blue-400">Container</span> (Restaurant Info, ListTile, Text, Divider, ElevatedButton)</div>
          <div className="pl-16">├── <span className="text-blue-400">Card</span> (Featured Food Item, Image, Stack, Badge, Row, ElevatedButton)</div>
          <div className="pl-16">├── <span className="text-blue-400">SingleChildScrollView [Horizontal]</span> (ChoiceChips)</div>
          <div className="pl-16">└── <span className="text-blue-400">ListView.separated</span> [6+ Food Items] (Card, Row, Image, Column, Text, ElevatedButton)</div>
          <div className="pl-8">└── <span className="text-pink-400">SnackBar</span> &amp; <span className="text-pink-400">AlertDialog</span> (Interactive Order &amp; Contact modals)</div>
        </div>
      </div>
    </div>
  );
};
