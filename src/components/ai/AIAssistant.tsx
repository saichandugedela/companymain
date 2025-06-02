import React, { useState } from 'react';
import { BrainCircuitIcon, XIcon, ArrowRightIcon, UserIcon } from 'lucide-react';
interface AIAssistantProps {
  onClose: () => void;
}
export function AIAssistant({
  onClose
}: AIAssistantProps) {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([{
    role: 'assistant',
    content: "Hello! I'm your AI assistant. How can I help you with your business today?"
  }, {
    role: 'user',
    content: 'What services do you offer for company formation in the Netherlands?'
  }, {
    role: 'assistant',
    content: 'We offer complete company formation services in the Netherlands, including business registration, virtual office solutions, and tax compliance assistance. Would you like more details about any specific service?'
  }]);
  const handleSendMessage = () => {
    if (!message.trim()) return;
    // Add user message to chat
    setChatHistory([...chatHistory, {
      role: 'user',
      content: message
    }]);
    // Clear input
    setMessage('');
    // Simulate AI response
    setTimeout(() => {
      setChatHistory(prev => [...prev, {
        role: 'assistant',
        content: "I'm analyzing your request about " + message.substring(0, 30) + '... Based on your global operations, I recommend scheduling a consultation with our tax experts to optimize your structure. Would you like me to arrange this?'
      }]);
    }, 1000);
  };
  return <div className="fixed bottom-6 right-6 z-50 w-96 bg-indigo-900/90 backdrop-blur-md rounded-2xl shadow-2xl border border-indigo-500/50 overflow-hidden animate-fadeInUp">
      <div className="flex items-center justify-between p-4 border-b border-indigo-700">
        <div className="flex items-center">
          <BrainCircuitIcon className="h-5 w-5 text-indigo-300 mr-2" />
          <h3 className="font-bold text-white">AI Business Assistant</h3>
        </div>
        <button onClick={onClose} className="text-indigo-300 hover:text-white transition-colors">
          <XIcon className="h-5 w-5" />
        </button>
      </div>
      <div className="h-80 p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-700 scrollbar-track-indigo-900">
        {chatHistory.map((msg, index) => <div key={index} className={`mb-3 max-w-[85%] ${msg.role === 'assistant' ? '' : 'ml-auto'}`}>
            <div className={`rounded-2xl p-3 ${msg.role === 'assistant' ? 'bg-indigo-700/60 text-white' : 'bg-indigo-500/40 text-white ml-auto'}`}>
              <p className="text-sm">{msg.content}</p>
            </div>
          </div>)}
      </div>
      <div className="p-4 border-t border-indigo-700">
        <div className="flex items-center">
          <input type="text" value={message} onChange={e => setMessage(e.target.value)} placeholder="Type your message..." className="flex-1 bg-indigo-700/30 border border-indigo-600/50 rounded-full px-4 py-2 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" onKeyPress={e => {
          if (e.key === 'Enter') handleSendMessage();
        }} />
          <button onClick={handleSendMessage} className="ml-2 p-2 bg-indigo-500 text-white rounded-full hover:bg-indigo-600 transition-colors">
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>;
}