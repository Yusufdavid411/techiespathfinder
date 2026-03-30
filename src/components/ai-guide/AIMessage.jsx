import React from 'react';

const AIMessage = ({ sender, text }) => {
  const className = sender === 'ai' ? 'ai-message ai' : 'ai-message user';
  return (
    <div className={className}>
      <p>{text}</p>
    </div>
  );
};

export default AIMessage;
