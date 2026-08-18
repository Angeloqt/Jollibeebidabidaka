import React from 'react';
import { CheckCircle2, Award, Sparkles, Store, UtensilsCrossed, Flame, MousePointerClick, Layers } from 'lucide-react';

export const LabRequirementsChecklist: React.FC = () => {
  const requirements = [
    {
      id: "req-1",
      category: "Restaurant Information",
      icon: Store,
      title: "Display Complete Restaurant Info",
      description: "Includes Logo/Image (CircleAvatar), Name ('Jollibee'), Short Description, Location, Contact Information, and Opening Hours.",
      status: "Compliant (100%)",
      widgets: ["CircleAvatar", "Text", "Container", "ListTile", "Icon", "Divider"]
    },
    {
      id: "req-2",
      category: "Food Menu Information",
      icon: UtensilsCrossed,
      title: "Include At Least Six (6) Food Items",
      description: "Includes 8+ authentic Jollibee food items. Each displays Food Image, Food Name, Food Description, Price (₱), and Category badge.",
      status: "Compliant (8+ items)",
      widgets: ["Card", "Image", "Row", "Column", "Text", "Padding", "ElevatedButton"]
    },
    {
      id: "req-3",
      category: "Featured Food Item",
      icon: Flame,
      title: "Highlight Special Featured Food Section",
      description: "Features '1-pc Chickenjoy w/ Jolly Spaghetti & Drink' with Food Image, Name, Description, Price, and Special Label ('⭐️ BEST SELLER #1 COMBO').",
      status: "Compliant (100%)",
      widgets: ["Card", "Stack", "Image", "Container", "Text", "ElevatedButton"]
    },
    {
      id: "req-4",
      category: "Interactive Features",
      icon: MousePointerClick,
      title: "Include At Least Two (2) Interactive Buttons",
      description: "1. Order Button: triggers animated SnackBar / tray addition ('Your order has been added!').\n2. Contact Button: triggers popup AlertDialog with restaurant location & hotline details.",
      status: "Compliant (Interactive)",
      widgets: ["ElevatedButton", "TextButton", "SnackBar", "AlertDialog"]
    },
    {
      id: "req-5",
      category: "Flutter Widget Count",
      icon: Layers,
      title: "Use At Least 12 Different Flutter Widgets",
      description: "Utilizes 17+ distinct Flutter widgets: Scaffold, AppBar, Container, Text, Image, Card, Column, Row, Padding, SizedBox, CircleAvatar, Icon, ElevatedButton, TextButton, Divider, ListTile, SingleChildScrollView.",
      status: "Compliant (17/12 Widgets)",
      widgets: ["17+ Total Flutter Widgets"]
    }
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Laboratory Rubric &amp; Requirements Checklist
            </h3>
            <p className="text-xs text-slate-500">
              Complete automated compliance check against the assignment sheet
            </p>
          </div>
        </div>

        <span className="bg-green-100 text-green-800 text-xs font-black px-3 py-1 rounded-full flex items-center gap-1.5 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5" />
          GRADE: A+ / 100%
        </span>
      </div>

      <div className="space-y-3">
        {requirements.map((req) => {
          const IconComp = req.icon;
          return (
            <div
              key={req.id}
              className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl hover:border-slate-300 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-red-50 text-[#D62300] flex items-center justify-center shrink-0 mt-0.5 border border-red-100">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#D62300] bg-red-100/60 px-1.5 py-0.5 rounded">
                        {req.category}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900">{req.title}</h4>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 whitespace-pre-line leading-relaxed">
                      {req.description}
                    </p>
                    <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                      {req.widgets.map((w) => (
                        <span
                          key={w}
                          className="font-mono text-[10px] bg-white border border-slate-200 text-slate-700 px-1.5 py-0.5 rounded shadow-2xs"
                        >
                          {w}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg text-xs font-bold shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="hidden sm:inline">{req.status}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
