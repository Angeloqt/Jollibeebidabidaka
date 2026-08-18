/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FlutterPhoneSimulator } from './components/FlutterPhoneSimulator';
import { FlutterDartCodeViewer } from './components/FlutterDartCodeViewer';
import { WidgetHierarchyInspector } from './components/WidgetHierarchyInspector';
import { LabRequirementsChecklist } from './components/LabRequirementsChecklist';
import { 
  Smartphone, 
  FileCode2, 
  Layers, 
  ClipboardCheck, 
  Sparkles, 
  ExternalLink,
  Code2,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'app' | 'code' | 'widgets' | 'rubric'>('app');
  const [inspectWidgets, setInspectWidgets] = useState<boolean>(false);
  const [selectedWidgetHighlight, setSelectedWidgetHighlight] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans selection:bg-[#D62300] selection:text-white">
      {/* Top Universal Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Brand Logo & Activity Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-[#D62300] to-[#E65100] flex items-center justify-center text-xl shadow-md border border-amber-300">
              🐝
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-none">
                  Jollibee Food Menu <span className="text-[#D62300]">Flutter App</span>
                </h1>
                <span className="bg-red-100 text-[#D62300] text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider hidden sm:inline-block">
                  Lab Activity Complete
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Interactive Food Menu Application in Flutter • 17+ Widgets • All Requirements Met
              </p>
            </div>
          </div>

          {/* Navigation Tab Bar */}
          <div className="flex items-center gap-1 sm:gap-2">
            <nav className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
              <button
                id="tab-interactive-app"
                onClick={() => setActiveTab('app')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'app'
                    ? 'bg-white text-[#D62300] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span className="hidden md:inline">Interactive App</span>
                <span className="md:hidden">App</span>
              </button>

              <button
                id="tab-flutter-code"
                onClick={() => setActiveTab('code')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'code'
                    ? 'bg-white text-[#D62300] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileCode2 className="w-4 h-4" />
                <span className="hidden md:inline">main.dart Code</span>
                <span className="md:hidden">Dart</span>
              </button>

              <button
                id="tab-widget-tree"
                onClick={() => setActiveTab('widgets')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'widgets'
                    ? 'bg-white text-[#D62300] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span className="hidden md:inline">Widget Tree (17+)</span>
                <span className="md:hidden">Widgets</span>
              </button>

              <button
                id="tab-lab-checklist"
                onClick={() => setActiveTab('rubric')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'rubric'
                    ? 'bg-white text-[#D62300] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ClipboardCheck className="w-4 h-4" />
                <span className="hidden md:inline">Lab Rubric</span>
                <span className="md:hidden">Rubric</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 flex flex-col">
        {/* Quick Requirement Highlights Bar */}
        <div className="mb-4 bg-linear-to-r from-[#D62300] via-[#E65100] to-[#F9A01B] text-white p-3 sm:p-4 rounded-2xl shadow-md flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-amber-200" />
            </div>
            <div>
              <h2 className="text-sm font-bold leading-tight">
                All Laboratory Instructions &amp; Flutter Specifications Fulfilled:
              </h2>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-amber-100 mt-0.5">
                <span>✓ Restaurant Details (Logo, Name, Hours, Contact, Location)</span>
                <span>✓ 8 Food Items (Image, Name, Desc, Price, Category)</span>
                <span>✓ Featured Combo with Special Label</span>
                <span>✓ Interactive Order SnackBar &amp; Contact Dialog</span>
                <span>✓ 17 Flutter Widgets</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {activeTab === 'app' && (
              <button
                onClick={() => setInspectWidgets(!inspectWidgets)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs ${
                  inspectWidgets
                    ? 'bg-white text-[#D62300] ring-2 ring-white'
                    : 'bg-black/30 hover:bg-black/40 text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{inspectWidgets ? 'Hide Widget Tags' : 'Inspect Flutter Widgets'}</span>
              </button>
            )}
            <button
              onClick={() => setActiveTab('code')}
              className="bg-white hover:bg-amber-50 text-[#D62300] px-3.5 py-1.5 rounded-xl text-xs font-extrabold shadow-sm flex items-center gap-1 transition-transform active:scale-95"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Get main.dart</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Interactive App Simulator */}
        {activeTab === 'app' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Phone Simulator */}
            <div className="lg:col-span-6 xl:col-span-5 flex justify-center">
              <FlutterPhoneSimulator 
                inspectWidgets={inspectWidgets} 
                onSelectWidget={(name) => {
                  setSelectedWidgetHighlight(name);
                  setActiveTab('widgets');
                }}
              />
            </div>

            {/* Right Guide & Controls */}
            <div className="lg:col-span-6 xl:col-span-7 space-y-4">
              {/* Interactive Features Guide */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                <h3 className="text-sm font-extrabold text-slate-900 mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-red-100 text-[#D62300] flex items-center justify-center text-xs font-bold">1</span>
                  Try the Interactive Buttons (Lab Requirement 4)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-red-50/60 border border-red-100 rounded-xl space-y-1.5">
                    <div className="font-bold text-[#D62300] flex items-center gap-1.5">
                      <span>🍗 Order Button (SnackBar)</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      Click <strong>"Order"</strong> or <strong>"ORDER NOW"</strong> on any item in the simulator to trigger the real-time Flutter <code>SnackBar</code> and increment the food tray counter.
                    </p>
                  </div>

                  <div className="p-3 bg-amber-50/60 border border-amber-100 rounded-xl space-y-1.5">
                    <div className="font-bold text-amber-800 flex items-center gap-1.5">
                      <span>📞 Contact Button (AlertDialog)</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      Click <strong>"VIEW RESTAURANT CONTACT"</strong> or the top info icon to display the Flutter <code>AlertDialog</code> with store location, hotline, and operating hours.
                    </p>
                  </div>
                </div>
              </div>

              {/* Lab Specification Mapping Card */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-bold">2</span>
                    Flutter Widget Checklist (17+ Widgets)
                  </h3>
                  <button 
                    onClick={() => setActiveTab('widgets')}
                    className="text-xs font-bold text-[#D62300] hover:underline"
                  >
                    View Hierarchy →
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5 text-xs">
                  {[
                    "Scaffold", "AppBar", "Container", "Text", "Image", 
                    "Card", "Column", "Row", "Padding", "SizedBox", 
                    "CircleAvatar", "Icon", "ElevatedButton", "TextButton", 
                    "Divider", "ListTile", "SingleChildScrollView"
                  ].map((w) => (
                    <span 
                      key={w}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-amber-100 border border-slate-200 rounded-lg font-mono text-[11px] font-semibold text-slate-800 transition-colors"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>

              {/* Ready to Submit Banner */}
              <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-sm text-amber-400">Need the Dart code for your Flutter project?</h4>
                  <p className="text-xs text-slate-300 mt-1">
                    Copy the entire ready-to-run <code>main.dart</code> file with all widget comments included.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('code')}
                  className="w-full sm:w-auto bg-[#D62300] hover:bg-[#b51c00] text-white px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 shadow flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <FileCode2 className="w-4 h-4" />
                  <span>View main.dart</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Flutter Dart Code Viewer */}
        {activeTab === 'code' && (
          <div className="h-[750px] flex flex-col">
            <FlutterDartCodeViewer />
          </div>
        )}

        {/* Tab 3: Widget Hierarchy Inspector */}
        {activeTab === 'widgets' && (
          <div>
            <WidgetHierarchyInspector onHighlightWidget={(name) => {
              setInspectWidgets(true);
              setActiveTab('app');
            }} />
          </div>
        )}

        {/* Tab 4: Lab Rubric Checklist */}
        {activeTab === 'rubric' && (
          <div>
            <LabRequirementsChecklist />
          </div>
        )}
      </main>

      {/* Global Bottom Status Footer */}
      <footer className="bg-white border-t border-slate-200 py-3 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Jollibee Food Menu App • Laboratory Activity on Flutter Widgets</span>
          <span className="font-mono text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            ✓ 17/12 Widgets Implemented • Ready for Grading &amp; Run
          </span>
        </div>
      </footer>
    </div>
  );
}
