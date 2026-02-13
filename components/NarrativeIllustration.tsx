
import React, { useEffect, useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { NarrativeModel } from '../types';

interface NarrativeIllustrationProps {
  scenario: string;
  model: NarrativeModel;
  pageId: number;
}

const NarrativeIllustration: React.FC<NarrativeIllustrationProps> = ({ scenario, model, pageId }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const generateImage = async () => {
      setLoading(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const prompt = `
          A professional, high-end 2D flat vector illustration in a cinematic widescreen format.
          Scenario: ${scenario}.
          Narrative Model Context: ${model}.
          
          STYLE REQUIREMENTS:
          - Aspect Ratio: 16:9 (Widescreen).
          - Minimalist 2D Flat vector design.
          - Clean, sharp lines with zero texture or grain.
          - Solid color fills, no 3D shading or gradients.
          - Color Palette: Deep navy background (#0F172A), vibrant cyan (#22D3EE), and violet purple (#8B5CF6) accents.
          - Characters: Modern, professional attire, mature facial features.
          - Composition: Wide cinematic view, focusing on movement and perspective.
          - ABSOLUTELY NO TEXT, NO CHARACTERS, NO WORDS.
          
          Technical context: Mobile education app header image, page ${pageId}.
        `;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: { parts: [{ text: prompt }] },
          config: {
            imageConfig: {
              aspectRatio: "16:9",
            }
          }
        });

        if (response.candidates?.[0]?.content?.parts) {
          for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
              setImageUrl(`data:image/png;base64,${part.inlineData.data}`);
              break;
            }
          }
        }
      } catch (error) {
        console.error("Error generating illustration:", error);
      } finally {
        setLoading(false);
      }
    };

    generateImage();
  }, [scenario, model, pageId]);

  return (
    <div className="w-full aspect-video flex items-center justify-center overflow-hidden rounded-2xl mb-6 relative bg-slate-900">
      {loading ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin"></div>
        </div>
      ) : imageUrl ? (
        <img 
          src={imageUrl} 
          alt={`Illustration`} 
          className="w-full h-full object-cover transition-opacity duration-700 opacity-100"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-slate-500 italic">
          در حال طراحی تصویر...
        </div>
      )}
    </div>
  );
};

export default NarrativeIllustration;
