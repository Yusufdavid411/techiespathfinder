import React, { useState } from 'react';
import AIMessage from './AIMessage';

const sampleAnswers = {
  'what should i learn first?': 'Start with foundational skills like HTML, CSS, and JavaScript. Then pick a favorite track (frontend, backend, or data).',
  'where can i learn this?': 'Use freeCodeCamp, Coursera, Udemy, and official docs. Practice with real mini-projects. ',
  'what project should i build first?': 'Build a personal portfolio website with responsive layout and interactive features.',
  'how long will this take?': 'Assuming 10-12 hours per week, beginners can see progress in 3-4 months with consistent learning.'
};

const getMockResponse = (question) => {
  const normalized = question.trim().toLowerCase();
  for (const key of Object.keys(sampleAnswers)) {
    if (normalized.includes(key)) {
      return sampleAnswers[key];
    }
  }
  return 'Great question! I recommend trying the tracking tool in this dashboard and I’ll adapt as you share more info.';
};

const AIGuide = () => {
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your Techies Pathfinder assistant. Ask me anything about your learning path.' }
  ]);
  const [input, setInput] = useState('');

  const onSend = () => {
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input.trim() };
    const reply = getMockResponse(input);

    setMessages((prev) => [...prev, userMessage, { sender: 'ai', text: reply }]);
    setInput('');
  };

  const onKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      onSend();
    }
  };

  return (
    <section className="dashboard-card ai-guide-card">
      <h2>AI Guide</h2>

      <div className="ai-assistant-placeholder">
        <button type="button" className="icon-btn">🎤</button>
        <button type="button" className="icon-btn">🔈</button>
        <span>Voice guidance coming soon</span>
      </div>

      <div className="ai-chat-box">
        {messages.map((msg, index) => (
          <AIMessage key={`${msg.sender}-${index}`} sender={msg.sender} text={msg.text} />
        ))}
      </div>

      <div className="ai-input-row">
        <input
          type="text"
          placeholder="Ask: What should I learn first?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <button type="button" className="button primary" onClick={onSend}>Send</button>
      </div>

      <div className="ai-sample-questions">
        <p><small>Try questions:</small></p>
        <ul>
          <li>What should I learn first?</li>
          <li>Where can I learn this?</li>
          <li>What project should I build first?</li>
          <li>How long will this take?</li>
        </ul>
      </div>
    </section>
  );
};

export default AIGuide;
