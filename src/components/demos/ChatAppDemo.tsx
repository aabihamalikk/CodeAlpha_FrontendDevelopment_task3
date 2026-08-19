import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MessageSquare,
  Users,
  Send,
  Paperclip,
  Mic,
  Lock,
  Wifi,
  Terminal,
  FileText,
  Volume2
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  time: string;
  isPrivate?: boolean;
  fileAttachment?: string;
  hasVoiceNote?: boolean;
}

export const ChatAppDemo: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'group' | 'private'>('group');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'Abiha Malik (Host)',
      text: 'Socket Server initialized on port 8080 via TCP/IP protocol.',
      time: '10:42 AM',
    },
    {
      id: '2',
      sender: 'CodeAlpha Lead',
      text: 'Testing multi-user broadcast and packet distribution.',
      time: '10:43 AM',
    },
    {
      id: '3',
      sender: 'UET CS Peer',
      text: 'Shared project documentation file.',
      time: '10:45 AM',
      fileAttachment: 'Sudoku_Algorithm_Paper.pdf (1.2 MB)',
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [socketLog, setSocketLog] = useState<string[]>([
    '[TCP/SOCKET] Server running on 0.0.0.0:8080',
    '[THREAD-1] Connection accepted from 192.168.1.105',
    '[THREAD-2] Client "Abiha Malik" joined #general-cs',
  ]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'Abiha Malik',
      text: inputVal,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isPrivate: activeTab === 'private',
    };

    setMessages((prev) => [...prev, newMsg]);
    setSocketLog((prev) => [
      ...prev,
      `[PACKET_OUT] Transmitted 1024 bytes buffer to ${activeTab === 'group' ? 'BROADCAST' : 'WHISPER'}`,
    ]);
    setInputVal('');
  };

  const handleSimulateFile = () => {
    const fileMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'Abiha Malik',
      text: 'Uploaded file attachment via socket buffer',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      fileAttachment: 'Dataset_Analysis_V2.csv (840 KB)',
    };
    setMessages((prev) => [...prev, fileMsg]);
    setSocketLog((prev) => [...prev, '[FILE_SOCKET] Chunked binary transfer completed']);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 font-bold">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Multi-User Socket Chat App Simulator
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Python Multi-threaded Socket Programming, TCP/IP & File Transport
            </p>
          </div>
        </div>

        {/* Room Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('group')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'group'
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span># general-group</span>
          </button>
          <button
            onClick={() => setActiveTab('private')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'private'
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Private Direct</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Chat Interface (8 cols) */}
        <div className="lg:col-span-8 flex flex-col h-[420px] bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200/80 dark:border-slate-800 overflow-hidden">
          {/* Chat Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages
              .filter((m) => (activeTab === 'private' ? m.isPrivate : !m.isPrivate))
              .map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[85%] ${
                    msg.sender.includes('Abiha') ? 'ml-auto items-end' : 'mr-auto items-start'
                  }`}
                >
                  <div className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-0.5 px-1">
                    {msg.sender} • {msg.time}
                  </div>
                  <div
                    className={`p-3 rounded-2xl text-xs sm:text-sm space-y-1.5 ${
                      msg.sender.includes('Abiha')
                        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 font-medium rounded-tr-none'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-tl-none shadow-xs'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.fileAttachment && (
                      <div className="inline-flex items-center gap-2 p-2 rounded-lg bg-black/10 dark:bg-black/20 border border-white/20 text-xs">
                        <FileText className="w-4 h-4" />
                        <span className="font-semibold underline truncate max-w-[180px]">
                          {msg.fileAttachment}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>

          {/* Form Controls */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
          >
            <button
              type="button"
              onClick={handleSimulateFile}
              title="Attach File"
              className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
            >
              <Paperclip className="w-4 h-4" />
            </button>
            <input
              type="text"
              placeholder={activeTab === 'group' ? 'Broadcast message to socket room...' : 'Type private message...'}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 px-3.5 py-2 text-xs sm:text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-100"
            />
            <button
              type="submit"
              className="p-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 rounded-xl shadow-md cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Socket Traffic Terminal Logs (4 cols) */}
        <div className="lg:col-span-4 bg-slate-950 rounded-xl p-4 border border-slate-800 text-xs font-mono flex flex-col justify-between space-y-3 h-[420px]">
          <div>
            <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2 mb-2 font-sans font-bold">
              <span className="flex items-center gap-1.5 text-slate-200">
                <Terminal className="w-3.5 h-3.5" />
                Socket Stream Log
              </span>
              <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                <Wifi className="w-3 h-3 animate-pulse" /> Live TCP
              </span>
            </div>

            <div className="space-y-1.5 text-slate-300 text-[11px] overflow-y-auto max-h-[300px]">
              {socketLog.map((log, idx) => (
                <div key={idx} className="text-emerald-400/90 leading-tight">
                  &gt; {log}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between">
            <span>Protocol: TCP/IP</span>
            <span>Buffer: 2048 KB</span>
          </div>
        </div>
      </div>
    </div>
  );
};
