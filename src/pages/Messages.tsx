import React, { useState } from 'react';
import { 
  Send, 
  Search, 
  MoreVertical, 
  Smile, 
  Paperclip, 
  Phone, 
  MessageSquare,
  CheckCheck,
  Check
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useDentalStore } from '@/lib/store';
import { toast } from 'sonner';

export const MessagesPage = () => {
  const { patients, messages, sendMessage } = useDentalStore();
  const [activePatientId, setActivePatientId] = useState<string>(patients[0]?.id || '');
  const [inputText, setInputText] = useState('');

  const activePatient = patients.find(p => p.id === activePatientId);
  const chatMessages = messages.filter(m => m.patientId === activePatientId);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage = {
      id: Math.random().toString(36).substr(2, 9),
      patientId: activePatientId,
      text: inputText,
      sender: 'clinic' as const,
      timestamp: new Date().toISOString(),
    };

    sendMessage(newMessage);
    setInputText('');
    
    // Mock auto-reply
    setTimeout(() => {
      toast.info(`Message sent to ${activePatient?.name} via WhatsApp`);
    }, 500);
  };

  return (
    <div className="h-[calc(100vh-140px)] flex bg-white rounded-2xl shadow-sm border overflow-hidden">
      {/* Sidebar - Contacts */}
      <div className="w-80 border-r flex flex-col">
        <div className="p-4 border-b">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <Input className="pl-9 bg-slate-100 border-none h-10" placeholder="Search chats..." />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {patients.map(patient => {
            const lastMsg = messages.filter(m => m.patientId === patient.id).pop();
            return (
              <div 
                key={patient.id}
                onClick={() => setActivePatientId(patient.id)}
                className={`p-4 flex items-center gap-3 cursor-pointer transition-colors ${activePatientId === patient.id ? 'bg-blue-50 border-r-4 border-blue-600' : 'hover:bg-slate-50'}`}
              >
                <Avatar className="h-12 w-12 shrink-0">
                  <AvatarFallback className="bg-slate-200 text-slate-600">{patient.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-slate-900 truncate">{patient.name}</p>
                    <span className="text-[10px] text-slate-400">10:45 AM</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {lastMsg ? lastMsg.text : 'Start a conversation...'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Chat Area */}
      {activePatient ? (
        <div className="flex-1 flex flex-col bg-slate-50/50">
          <header className="p-4 border-b bg-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-blue-100 text-blue-600 font-bold">{activePatient.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-bold text-slate-900">{activePatient.name}</p>
                <p className="text-[10px] text-emerald-600 font-medium">Online (WhatsApp)</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon"><Phone size={18} className="text-slate-500" /></Button>
              <Button variant="ghost" size="icon"><MoreVertical size={18} className="text-slate-500" /></Button>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div className="text-center">
              <span className="px-3 py-1 bg-white border rounded-full text-[10px] font-medium text-slate-400">TODAY</span>
            </div>

            {chatMessages.map(msg => (
              <div key={msg.id} className={`flex ${msg.sender === 'clinic' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] rounded-2xl px-4 py-2 text-sm shadow-sm ${msg.sender === 'clinic' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white text-slate-900 rounded-tl-none border'}`}>
                  {msg.text}
                  <div className={`flex items-center justify-end gap-1 mt-1 ${msg.sender === 'clinic' ? 'text-blue-100' : 'text-slate-400'}`}>
                    <span className="text-[10px]">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    {msg.sender === 'clinic' && <CheckCheck size={12} />}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <footer className="p-4 bg-white border-t">
            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <Button type="button" variant="ghost" size="icon" className="shrink-0 text-slate-400 hover:text-blue-600">
                <Smile size={20} />
              </Button>
              <Button type="button" variant="ghost" size="icon" className="shrink-0 text-slate-400 hover:text-blue-600">
                <Paperclip size={20} />
              </Button>
              <Input 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type a message or use a template..." 
                className="bg-slate-100 border-none h-11 focus-visible:ring-blue-500"
              />
              <Button type="submit" size="icon" className="bg-blue-600 hover:bg-blue-700 shrink-0">
                <Send size={18} />
              </Button>
            </form>
          </footer>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center bg-slate-50 text-slate-400">
          <div className="text-center">
            <MessageSquare size={64} className="mx-auto mb-4 opacity-10" />
            <p>Select a contact to start messaging</p>
          </div>
        </div>
      )}
    </div>
  );
};