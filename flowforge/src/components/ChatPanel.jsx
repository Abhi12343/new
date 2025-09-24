import React, { useState, useRef, useEffect } from 'react';
import Picker from 'emoji-picker-react';

const ChatPanel = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const messagesEndRef = useRef(null);
  const emojiPickerRef = useRef(null);
  const emojiButtonRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target) &&
        emojiButtonRef.current &&
        !emojiButtonRef.current.contains(event.target)
      ) {
        setShowEmojiPicker(false);
      }
    };

    if (showEmojiPicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showEmojiPicker]);

  const handleSend = () => {
    if (input.trim()) {
      const newMessage = { id: Date.now(), text: input.trim() };
      setMessages((prevMessages) => [...prevMessages, newMessage]);
      setInput('');
      setShowEmojiPicker(false);
    }
  };

  // This now sends the emoji directly to the chat
  const handleEmojiSelect = (event, emojiObject) => {
    const newMessage = { id: Date.now(), text: emojiObject.emoji };
    setMessages((prevMessages) => [...prevMessages, newMessage]);
    setShowEmojiPicker(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="w-[300px] border-l border-gray-300 bg-white flex flex-col h-full relative">
      <div className="p-4 font-semibold border-b">Project Chat</div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
        {messages.map((msg) => (
          <div key={msg.id} className="bg-gray-100 p-2 rounded break-words">{msg.text}</div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Emoji Picker */}
      {showEmojiPicker && (
        <div ref={emojiPickerRef} className="absolute bottom-16 right-4 z-50">
          <Picker onEmojiClick={handleEmojiSelect} theme="light" />
        </div>
      )}

      {/* Chat Input */}
      <div className="p-3 border-t flex items-center gap-2">
        <button
          ref={emojiButtonRef}
          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          className="text-xl p-1 rounded-full hover:bg-gray-200"
        >
          😊
        </button>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message"
          className="flex-1 border rounded p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSend}
          className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!input.trim()}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatPanel;
