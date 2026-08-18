import React, { useState } from 'react';
import { FLUTTER_DART_CODE } from '../data/flutterDartCode';
import { Copy, Check, Download, FileCode2, Sparkles, Terminal, Code2 } from 'lucide-react';

export const FlutterDartCodeViewer: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);
  const [searchFilter, setSearchFilter] = useState<string>('');

  const handleCopy = () => {
    navigator.clipboard.writeText(FLUTTER_DART_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const blob = new Blob([FLUTTER_DART_CODE], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'main.dart';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col h-full">
      {/* Code Header Bar */}
      <div className="bg-slate-950 border-b border-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
          </div>
          <div className="h-4 w-px bg-slate-800 mx-1" />
          <div className="flex items-center gap-2 text-slate-200 text-xs font-mono font-bold">
            <FileCode2 className="w-4 h-4 text-cyan-400" />
            <span>lib/main.dart</span>
            <span className="text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-800 px-1.5 py-0.5 rounded font-mono">
              Flutter 3.x / Dart 3
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-download-dart"
            onClick={handleDownload}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-1.5 transition-colors active:scale-95"
            title="Download main.dart file"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download .dart</span>
          </button>

          <button
            id="btn-copy-dart-code"
            onClick={handleCopy}
            className="bg-[#D62300] hover:bg-[#b51c00] text-white text-xs font-bold px-3.5 py-1.5 rounded-lg shadow-sm flex items-center gap-1.5 transition-all active:scale-95"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span>Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Full Flutter Code</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-amber-950/40 border-b border-amber-800/40 px-4 py-2 flex items-center justify-between text-xs text-amber-300">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Laboratory Complete:</strong> Ready to paste into DartPad, Android Studio, or VS Code! Contains all 17+ requested widgets.
          </span>
        </div>
      </div>

      {/* Code Editor Body */}
      <div className="flex-1 p-4 overflow-auto font-mono text-xs leading-relaxed text-slate-300 bg-[#0D1117] selection:bg-cyan-900 selection:text-white">
        <pre className="whitespace-pre overflow-x-auto">
          <code>{FLUTTER_DART_CODE}</code>
        </pre>
      </div>

      {/* Footer Info */}
      <div className="bg-slate-950 border-t border-slate-800 px-4 py-2 flex items-center justify-between text-[11px] text-slate-400 font-mono">
        <span>Lines: ~450 • Size: ~16 KB • Flutter Material 3</span>
        <span className="text-emerald-400 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Zero External Packages (Pure Flutter SDK)
        </span>
      </div>
    </div>
  );
};
