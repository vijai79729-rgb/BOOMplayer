
import React, { useState } from 'react';
import { AppState, ThemeColor } from '../types';
import { THEME_CONFIGS } from '../constants';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  state: AppState;
  onUpdateState: (updates: Partial<AppState>) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose, state, onUpdateState }) => {
  const themeColors = [ThemeColor.Blue, ThemeColor.Purple, ThemeColor.Rose, ThemeColor.Emerald, ThemeColor.Amber];
  const [showGuidance, setShowGuidance] = useState(false);

  const theme = THEME_CONFIGS[state.themeColor];

  const PermissionToggle = ({ 
    label, 
    sublabel, 
    value, 
    onToggle 
  }: { 
    label: string, 
    sublabel: string, 
    value: boolean, 
    onToggle: () => void 
  }) => (
    <div className="grid grid-cols-[1fr_auto] items-center gap-4 p-4 bg-zinc-800/20 rounded-2xl border border-white/5 transition-all hover:bg-zinc-800/30 group">
      <div className="min-w-0">
        <p className="font-bold text-sm truncate transition-colors group-hover:text-white">{label}</p>
        <p className="text-[10px] opacity-40 uppercase tracking-tight truncate">{sublabel}</p>
      </div>
      <button 
        onClick={onToggle}
        className={`w-12 h-6 rounded-full transition-all duration-300 relative shrink-0 ${value ? theme.bg : 'bg-zinc-700'}`}
        aria-checked={value}
        role="switch"
      >
         <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-md ${value ? 'left-7' : 'left-1'}`}></div>
      </button>
    </div>
  );

  return (
    <div 
      className={`fixed inset-0 z-[110] flex items-center justify-center transition-all duration-300 px-4 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
    >
      <div className={`w-full max-w-sm p-6 rounded-[32px] shadow-3xl transform transition-all duration-500 overflow-y-auto max-h-[90vh] ${isOpen ? 'scale-100' : 'scale-90'} ${state.isDarkMode ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-900'} border border-white/10`}>
        <div className="flex justify-between items-center mb-8">
           <h2 className="text-xl font-black italic tracking-tighter uppercase">App Preferences</h2>
           <button onClick={onClose} className="p-2 rounded-full hover:bg-zinc-800/50 transition-colors" aria-label="Close settings">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
           </button>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {/* Theme Colors Grid */}
          <section>
            <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 block mb-4">Accent Aura</label>
            <div className="grid grid-cols-5 gap-2 px-1">
               {themeColors.map(color => (
                 <button 
                  key={color}
                  onClick={() => onUpdateState({ themeColor: color })}
                  className={`aspect-square rounded-full transition-all duration-300 border-4 flex items-center justify-center ${state.themeColor === color ? 'scale-110 border-white shadow-lg' : 'border-transparent scale-100'} ${THEME_CONFIGS[color].bg}`}
                  aria-label={`Switch to ${color} theme`}
                 >
                   {state.themeColor === color && (
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                       <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                     </svg>
                   )}
                 </button>
               ))}
            </div>
          </section>

          {/* Permissions Grid System */}
          <section>
            <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 block mb-4">System Access</label>
            <div className="grid grid-cols-1 gap-2.5">
              <PermissionToggle 
                label="Enhanced UI" 
                sublabel="Accessibility mode" 
                value={state.isAccessibilityEnabled} 
                onToggle={() => onUpdateState({ isAccessibilityEnabled: !state.isAccessibilityEnabled })}
              />

              <PermissionToggle 
                label="Allow Override" 
                sublabel="Draw over other apps" 
                value={state.isOverrideAllowed} 
                onToggle={() => onUpdateState({ isOverrideAllowed: !state.isOverrideAllowed })}
              />

              <PermissionToggle 
                label="File Access" 
                sublabel="Local storage & songs" 
                value={state.isFileAccessAllowed} 
                onToggle={() => onUpdateState({ isFileAccessAllowed: !state.isFileAccessAllowed })}
              />
            </div>
          </section>

          {/* Shutter Size Adjustment Grid */}
          <section>
            <div className="grid grid-cols-[1fr_auto] items-center mb-4">
              <label className="text-[10px] font-bold uppercase tracking-widest opacity-40">Shutter Scale</label>
              <span className="text-[10px] font-mono opacity-60 bg-white/5 px-2 py-0.5 rounded-md">{state.shutterSize}px</span>
            </div>
            <div className="px-1">
              <input 
                type="range"
                min="40"
                max="120"
                step="2"
                value={state.shutterSize}
                onChange={(e) => onUpdateState({ shutterSize: Number(e.target.value) })}
                className={`w-full h-1.5 rounded-lg appearance-none cursor-pointer ${state.isDarkMode ? 'bg-zinc-800' : 'bg-zinc-200'} accent-white`}
                style={{ 
                   background: `linear-gradient(to right, ${theme.bg.split('-')[1] === 'blue' ? '#2563eb' : theme.bg.split('-')[1] === 'purple' ? '#9333ea' : theme.bg.split('-')[1] === 'rose' ? '#e11d48' : theme.bg.split('-')[1] === 'emerald' ? '#059669' : '#d97706'} 0%, ${theme.bg.split('-')[1] === 'blue' ? '#2563eb' : theme.bg.split('-')[1] === 'purple' ? '#9333ea' : theme.bg.split('-')[1] === 'rose' ? '#e11d48' : theme.bg.split('-')[1] === 'emerald' ? '#059669' : '#d97706'} ${((state.shutterSize - 40) / 80) * 100}%, ${state.isDarkMode ? '#27272a' : '#e4e4e7'} ${((state.shutterSize - 40) / 80) * 100}%, ${state.isDarkMode ? '#27272a' : '#e4e4e7'} 100%)`
                }}
              />
              <div className="grid grid-cols-2 mt-2">
                <span className="text-[8px] opacity-40 font-bold uppercase">Min Size</span>
                <span className="text-[8px] opacity-40 font-bold uppercase text-right">Max Size</span>
              </div>
            </div>
          </section>

          {/* Accessibility Guidance */}
          <section className="border-t border-white/5 pt-6">
             <button 
               onClick={() => setShowGuidance(!showGuidance)}
               className="grid grid-cols-[1fr_auto] items-center w-full text-xs font-bold opacity-60 hover:opacity-100 transition-opacity uppercase tracking-widest"
             >
                <span>Setup Guide</span>
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform ${showGuidance ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
             </button>
             
             {showGuidance && (
               <div className="mt-4 p-4 rounded-2xl bg-zinc-800/40 text-[11px] leading-relaxed border border-white/5 animate-in fade-in slide-in-from-top-2 duration-300">
                 <p className="font-bold text-white/90 mb-2">Android Accessibility Setup:</p>
                 <ol className="grid grid-cols-1 gap-1 list-decimal pl-4 opacity-70">
                   <li>Open System Accessibility settings</li>
                   <li>Select Edge Player from the list</li>
                   <li>Tap on the shortcut toggle</li>
                   <li>Select the accessibility button</li>
                   <li>Grant "Allow override" permission</li>
                 </ol>
               </div>
             )}
          </section>
        </div>

        <button 
          onClick={onClose}
          className={`w-full py-3.5 rounded-2xl font-black mt-10 transition-all active:scale-95 ${theme.bg} text-white shadow-xl uppercase tracking-widest text-[10px]`}
        >
          Confirm Settings
        </button>
      </div>
    </div>
  );
};

export default SettingsPanel;
