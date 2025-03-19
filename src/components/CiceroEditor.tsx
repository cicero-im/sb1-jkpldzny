import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Settings, Share2 } from 'lucide-react';
import { createEditor } from '@umoteam/editor';

const CiceroEditor = () => {
  const navigate = useNavigate();
  const editorRef = useRef<any | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [title, setTitle] = useState('Untitled Document');

  useEffect(() => {
    if (containerRef.current && !editorRef.current) {
      const editor = createEditor({
        container: containerRef.current,
        defaultConfig: {
          theme: 'light',
          content: '',
          toolbar: {
            items: [
              'heading',
              'bold',
              'italic',
              'underline',
              'strike',
              'bulletedList',
              'numberedList',
              'alignment',
              'indent',
              'outdent',
              'link',
              'image',
              'table',
              'undo',
              'redo'
            ]
          },
          placeholder: 'Start writing...',
          height: '100%'
        }
      });

      editorRef.current = editor;

      return () => {
        if (editorRef.current) {
          editorRef.current.destroy();
          editorRef.current = null;
        }
      };
    }
  }, []);

  const handleSave = async () => {
    if (editorRef.current) {
      try {
        const content = await editorRef.current.getContent();
        console.log('Saving document:', { title, content });
        // Here you would typically save to a backend
      } catch (error) {
        console.error('Error saving document:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F7F4] flex flex-col">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <button
                onClick={() => navigate('/dashboard')}
                className="mr-4 p-2 hover:bg-gray-100 rounded-full"
              >
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </button>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="text-xl font-playfair font-semibold border-none focus:outline-none focus:ring-0 bg-transparent"
              />
            </div>
            <div className="flex items-center space-x-4">
              <button className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">
                <Share2 className="w-5 h-5 mr-2" />
                Share
              </button>
              <button 
                onClick={handleSave}
                className="flex items-center px-4 py-2 bg-[#9D0208] text-white rounded-md hover:bg-[#7d0206] transition-colors"
              >
                <Save className="w-5 h-5 mr-2" />
                Save
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <Settings className="w-6 h-6 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow-sm rounded-lg overflow-hidden min-h-[calc(100vh-12rem)]">
          <div ref={containerRef} className="w-full h-full" style={{ minHeight: '600px' }} />
        </div>
      </main>
    </div>
  );
};

export default CiceroEditor;