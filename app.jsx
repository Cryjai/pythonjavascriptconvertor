import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ArrowRight, Code, Loader2, Sparkles, Zap } from 'lucide-react';

const CodeVerter = () => {
  const languages = [
    'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C#', 'C', 'Go', 
    'Rust', 'Swift', 'Kotlin', 'PHP', 'Ruby', 'Scala', 'R', 'MATLAB', 
    'Perl', 'Haskell', 'Lua', 'Dart', 'Elixir', 'F#', 'Clojure', 
    'Objective-C', 'Visual Basic'
  ];

  const [sourceCode, setSourceCode] = useState('# Example Python code\ndef fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)\n\nprint(fibonacci(10))');
  const [targetCode, setTargetCode] = useState('');
  const [sourceLanguage, setSourceLanguage] = useState('Python');
  const [targetLanguage, setTargetLanguage] = useState('JavaScript');
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState('');

  const convertCode = async () => {
    if (!sourceCode.trim()) {
      setError('Please enter some code to convert');
      return;
    }

    setIsConverting(true);
    setError('');
    setTargetCode('');

    try {
      const prompt = `Convert the following ${sourceLanguage} code to ${targetLanguage}. Only return the converted code without any explanation or markdown formatting:

${sourceCode}`;

      const response = await window.claude.complete(prompt);
      setTargetCode(response);
    } catch (err) {
      setError('Failed to convert code. Please try again.');
      console.error('Conversion error:', err);
    } finally {
      setIsConverting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      {/* Header */}
      <div className="relative backdrop-blur-sm bg-black/30 border-b border-purple-500/20 px-6 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center gap-4">
            <div className="relative">
              <Zap className="w-10 h-10 text-purple-400 animate-pulse" />
              <Sparkles className="w-4 h-4 text-yellow-400 absolute -top-1 -right-1" />
            </div>
            <div>
              <h1 className="text-4xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                CodeVerter
              </h1>
              <p className="text-purple-300 text-sm font-medium">AI-Powered Code Translation</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative p-6">
        <div className="max-w-7xl mx-auto">
          {/* Language Selection */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <LanguageDropdown 
              value={sourceLanguage}
              onChange={setSourceLanguage}
              languages={languages}
              placeholder="Source Language"
            />
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-full shadow-lg shadow-purple-500/50">
              <ArrowRight className="w-6 h-6 text-white" />
            </div>
            <LanguageDropdown 
              value={targetLanguage}
              onChange={setTargetLanguage}
              languages={languages}
              placeholder="Target Language"
            />
          </div>

          {/* Convert Button */}
          <div className="flex justify-center mb-8">
            <button
              onClick={convertCode}
              disabled={isConverting}
              className="group relative flex items-center gap-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 disabled:from-purple-800 disabled:to-blue-800 disabled:cursor-not-allowed px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/70 hover:scale-105"
            >
              {isConverting ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span className="bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                    Converting Magic...
                  </span>
                </>
              ) : (
                <>
                  <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                  <span className="bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                    Convert Code
                  </span>
                </>
              )}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/20 border-2 border-red-500 backdrop-blur-sm text-red-200 px-6 py-4 rounded-xl mb-6 text-center font-medium shadow-lg">
              {error}
            </div>
          )}

          {/* Code Panels */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Source Code Panel */}
            <div className="backdrop-blur-sm bg-black/40 border border-purple-500/30 rounded-2xl overflow-hidden shadow-2xl shadow-purple-500/20 hover:shadow-purple-500/40 transition-shadow">
              <div className="bg-gradient-to-r from-purple-600/30 to-blue-600/30 px-6 py-4 border-b border-purple-500/30 backdrop-blur-sm">
                <h3 className="font-bold text-lg text-purple-200 flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  Source ({sourceLanguage})
                </h3>
              </div>
              <textarea
                value={sourceCode}
                onChange={(e) => setSourceCode(e.target.value)}
                className="w-full h-96 p-6 bg-transparent text-gray-100 font-mono text-sm resize-none border-none outline-none placeholder-gray-500"
                placeholder="Paste your code here..."
              />
            </div>

            {/* Target Code Panel */}
            <div className="backdrop-blur-sm bg-black/40 border border-blue-500/30 rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/20 hover:shadow-blue-500/40 transition-shadow">
              <div className="bg-gradient-to-r from-blue-600/30 to-purple-600/30 px-6 py-4 border-b border-blue-500/30 backdrop-blur-sm">
                <h3 className="font-bold text-lg text-blue-200 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Output ({targetLanguage})
                </h3>
              </div>
              <div className="relative">
                <textarea
                  value={targetCode}
                  readOnly
                  className="w-full h-96 p-6 bg-transparent text-gray-100 font-mono text-sm resize-none border-none outline-none placeholder-gray-500"
                  placeholder={isConverting ? "✨ Converting..." : "Your converted code appears here..."}
                />
                {isConverting && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                    <div className="text-center">
                      <Loader2 className="w-12 h-12 animate-spin text-purple-400 mx-auto mb-3" />
                      <p className="text-purple-300 font-medium">AI is working...</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Info Card */}
          <div className="mt-8 backdrop-blur-sm bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/20 rounded-xl p-6 text-center">
            <p className="text-purple-200 font-medium">
              ⚡ Powered by Claude AI • Instant Code Translation • 25+ Languages
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative mt-12 backdrop-blur-sm bg-black/40 border-t border-purple-500/20 py-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-lg font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-2">
            By Acry CEO
          </p>
          <p className="text-purple-300 font-medium flex items-center justify-center gap-2">
            Made with <span className="text-2xl animate-pulse">🔥</span> without Caffeine
          </p>
        </div>
      </footer>
    </div>
  );
};

const LanguageDropdown = ({ value, onChange, languages, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  const filteredLanguages = languages.filter(lang =>
    lang.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageSelect = (language) => {
    onChange(language);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="relative w-full sm:w-auto" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between gap-3 backdrop-blur-sm bg-purple-900/30 hover:bg-purple-800/40 border-2 border-purple-500/30 hover:border-purple-400/50 px-6 py-4 rounded-xl min-w-64 text-left shadow-lg transition-all hover:shadow-purple-500/30"
      >
        <span className="text-purple-100 font-semibold">{value || placeholder}</span>
        <ChevronDown className={`w-5 h-5 text-purple-300 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 backdrop-blur-sm bg-purple-950/95 border-2 border-purple-500/30 rounded-xl shadow-2xl shadow-purple-500/30 z-50 max-h-64 overflow-hidden">
          <div className="p-3 border-b border-purple-500/30">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              className="w-full px-4 py-2 bg-purple-900/50 text-purple-100 placeholder-purple-400 rounded-lg border border-purple-500/30 text-sm outline-none focus:border-purple-400"
              autoFocus
            />
          </div>
          <div className="max-h-48 overflow-y-auto">
            {filteredLanguages.length > 0 ? (
              filteredLanguages.map((language) => (
                <button
                  key={language}
                  onClick={() => handleLanguageSelect(language)}
                  className={`w-full text-left px-6 py-3 hover:bg-purple-700/50 transition-colors font-medium ${
                    value === language 
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white' 
                      : 'text-purple-200'
                  }`}
                >
                  {language}
                </button>
              ))
            ) : (
              <div className="px-6 py-3 text-purple-400 text-sm">No languages found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CodeVerter;
