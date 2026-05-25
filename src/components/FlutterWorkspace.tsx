import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  File, Folder, Copy, Check, Terminal, ExternalLink, HelpCircle, 
  Database, ShieldCheck, Cpu, Smartphone, BookOpen, AlertCircle
} from 'lucide-react';
import { FLUTTER_CODEBASE, FlutterFile } from '../flutterCode';

export default function FlutterWorkspace() {
  const [selectedFile, setSelectedFile] = useState<FlutterFile>(FLUTTER_CODEBASE[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="w-full flex flex-col h-full bg-[#1E1E2E] text-[#CDD6F4] rounded-3xl overflow-hidden shadow-2xl border border-[#313244]/80">
      
      {/* Dev Workspace Header Tab Bar */}
      <div className="bg-[#11111B] px-5 py-4 border-b border-[#313244] flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Smartphone className="w-5 h-5 text-[#F5C2E7]" />
          <div>
            <h3 className="text-sm font-black text-white font-mono uppercase tracking-wider">MeowMate Flutter Core Desk</h3>
            <p className="text-[10px] text-[#A6ADC8]">Production-ready Dart codebase & Firebase database links</p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F38BA8]"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#F9E2AF]"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#A6E3A1]"></span>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden flex-col md:flex-row min-h-[500px]">
        {/* Left Side: Directory Structure & Explanations */}
        <div className="w-full md:w-[220px] bg-[#181825] border-r border-[#313244] flex flex-col justify-between p-4 flex-shrink-0">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-[#89B4FA] uppercase tracking-wider block">Workspace Directory</span>
            
            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex items-center space-x-1.5 text-[#F5C2E7] font-semibold py-1">
                <Folder className="w-4 h-4 text-[#F5C2E7] fill-current" />
                <span>meowmate /</span>
              </div>
              
              <div className="pl-3 space-y-1">
                {FLUTTER_CODEBASE.map(file => {
                  const isSelected = file.path === selectedFile.path;
                  return (
                    <button
                      key={file.path}
                      onClick={() => setSelectedFile(file)}
                      className={`w-full text-left p-1.5 rounded-lg flex items-center space-x-1.5 transition-colors ${isSelected ? 'bg-[#313244] text-white font-black' : 'text-[#BAC2DE] hover:bg-[#313244]/40'}`}
                    >
                      <File className={`w-3.5 h-3.5 ${isSelected ? 'text-[#A6E3A1]' : 'text-gray-400'}`} />
                      <span className="truncate">{file.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Core Info Architecture Panel */}
          <div className="pt-4 border-t border-[#313244]/80 text-[10px] space-y-3">
            <div className="p-3 bg-[#11111B] rounded-2xl border border-[#313244]/50 leading-relaxed text-[#BAC2DE]">
              <div className="flex items-center space-x-1 mb-1 text-white">
                <Cpu className="w-3.5 h-3.5 text-amber-300" />
                <span className="font-bold">Database Architecture</span>
              </div>
              MeowMate relies on strict Cloud Firestore collections mirroring: Users, Cats, Reminders, Feeding rules, Diaries, Health updates, and Expenses.
            </div>

            <div className="p-3 bg-[#11111B] rounded-2xl border border-[#313244]/50 leading-relaxed text-[#BAC2DE]">
              <div className="flex items-center space-x-1 mb-1 text-white">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                <span className="font-bold">Storage Blocks</span>
              </div>
              Profile banners and bill attachments save sequentially deep inside standard Firebase Storage directories.
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Code Viewer */}
        <div className="flex-1 flex flex-col bg-[#1E1E2E] overflow-hidden">
          
          {/* File Tab Bar */}
          <div className="bg-[#11111B] px-4 py-2 flex items-center justify-between border-b border-[#313244]">
            <div className="flex items-center space-x-1.5 font-mono text-xs text-[#CDD6F4]">
              <Terminal className="w-4 h-4 text-[#A6E3A1]" />
              <span className="text-[#A6E3A1] font-semibold">{selectedFile.path}</span>
            </div>
            <button
              onClick={handleCopy}
              className="bg-[#313244] hover:bg-[#45475a] text-white py-1.5 px-3 rounded-xl border border-[#45475a] text-[11px] font-bold flex items-center space-x-1 transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#A6E3A1]" />
                  <span className="text-[#A6E3A1]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive Code Stream */}
          <div className="flex-1 p-5 overflow-auto font-mono text-xs leading-relaxed bg-[#1E1E2E] max-h-[660px] scrollbar-thin">
            <pre className="text-[#A6E3A1] whitespace-pre-wrap select-text">
              <code>{selectedFile.content}</code>
            </pre>
          </div>

          {/* Exporter Footer guidelines */}
          <div className="bg-[#11111B] p-3 border-t border-[#313244] flex items-center justify-between text-[11px] text-[#A6ADC8]">
            <span className="flex items-center">
              <BookOpen className="w-3.5 h-3.5 mr-1 text-[#FAB387]" /> Choose files on the left tree to inspect complete code templates
            </span>
            <span className="font-mono text-[#BAC2DE]">Dart v3.0 SDK Ready</span>
          </div>

        </div>
      </div>
    </div>
  );
}
