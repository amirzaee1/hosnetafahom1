
import React from 'react';

interface SmartTextProps {
  text: string;
  highlightIndices: number[];
  colorIndices: number[];
}

const SmartText: React.FC<SmartTextProps> = ({ text, highlightIndices, colorIndices }) => {
  // Split by common Persian sentence delimiters
  const sentences = text.split(/(?<=[.!?؟])\s+/);

  return (
    <div className="space-y-6">
      {sentences.map((sentence, idx) => {
        const isHighlighted = highlightIndices.includes(idx);
        const isColored = colorIndices.includes(idx);
        
        let className = "text-gray-300 leading-[2] text-lg transition-all duration-300 ";
        
        if (isHighlighted) {
          className += "font-bold text-white ";
        }
        
        let inlineStyle: React.CSSProperties = {};
        if (isColored) {
          // Alternative color #A78BFA or #22D3EE
          inlineStyle = { color: idx % 2 === 0 ? '#22D3EE' : '#A78BFA' };
        }

        return (
          <p key={idx} className={className} style={inlineStyle}>
            {sentence}
          </p>
        );
      })}
    </div>
  );
};

export default SmartText;
