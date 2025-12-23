
import React, { useState, useEffect, useRef } from 'react';
import { ChemicalElement, AIExamPaper } from '../types';
import { generateAIExam } from '../services/geminiService';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface AIExamModalProps {
  onClose: () => void;
  allElements: ChemicalElement[];
}

const AIExamModal: React.FC<AIExamModalProps> = ({ onClose, allElements }) => {
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("正在分析考纲...");
  const [examPaper, setExamPaper] = useState<AIExamPaper | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  
  // Track answers. For sub-questions: key = "qID_subID". For main: key = "qID"
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [paperMode, setPaperMode] = useState(false);

  const examPaperRef = useRef<HTMLDivElement>(null);

  // Dynamic loading text effect
  useEffect(() => {
    if (!loading) return;
    const texts = [
        "正在分析考纲...",
        "正在编写选择题...",
        "正在设计实验大题...",
        "正在生成参考答案...",
        "正在排版试卷..."
    ];
    let i = 0;
    const interval = setInterval(() => {
        i = (i + 1) % texts.length;
        setLoadingText(texts[i]);
    }, 2000);
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setExamPaper(null);
    setLoadingText("正在分析考纲...");
    setSubmitted(false);
    setUserAnswers({});
    
    // We pass the full list, but the service will handle slicing to prevent payload errors
    const result = await generateAIExam(allElements);
    
    if (result) {
        setExamPaper(result);
    } else {
        setError("生成试卷失败，可能是网络波动或模型繁忙。请点击重试。");
    }
    setLoading(false);
  };

  const handleAnswer = (key: string, val: string) => {
      if (submitted) return;
      setUserAnswers(prev => ({...prev, [key]: val}));
  };

  const calculateScore = () => {
      if (!examPaper) return 0;
      let score = 0;
      
      examPaper.sections.forEach(sec => {
          sec.questions.forEach(q => {
              if (q.type === 'choice') {
                  if (userAnswers[q.id.toString()] === q.answer) score += q.score;
              } else if (q.subQuestions) {
                  q.subQuestions.forEach(sq => {
                      const key = `${q.id}_${sq.id}`;
                      const userVal = userAnswers[key]?.trim();
                      if (userVal && (userVal === sq.answer || sq.answer.includes(userVal))) {
                          score += sq.score;
                      }
                  });
              }
          });
      });
      return score;
  };

  const handleDownloadImage = async () => {
      if (!examPaperRef.current) return;
      setExporting(true);
      try {
          const canvas = await html2canvas(examPaperRef.current, {
              scale: 2, // Higher quality
              useCORS: true,
              backgroundColor: '#ffffff'
          });
          
          const link = document.createElement('a');
          link.download = `${examPaper?.title || 'Chemistry_Exam'}.png`;
          link.href = canvas.toDataURL('image/png');
          link.click();
      } catch (e) {
          console.error("Image Export Failed", e);
          alert("图片生成失败，请重试");
      }
      setExporting(false);
  };

  const handleDownloadPDF = async () => {
      if (!examPaperRef.current) return;
      setExporting(true);
      try {
          const canvas = await html2canvas(examPaperRef.current, {
              scale: 2,
              useCORS: true,
              backgroundColor: '#ffffff'
          });

          const imgData = canvas.toDataURL('image/png');
          const pdf = new jsPDF('p', 'mm', 'a4');
          
          const imgWidth = 210; // A4 width in mm
          const pageHeight = 297; // A4 height in mm
          const imgHeight = (canvas.height * imgWidth) / canvas.width;
          
          let heightLeft = imgHeight;
          let position = 0;

          // First page
          pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;

          // Subsequent pages
          while (heightLeft >= 0) {
              position = heightLeft - imgHeight;
              pdf.addPage();
              pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
              heightLeft -= pageHeight;
          }

          pdf.save(`${examPaper?.title || 'Chemistry_Exam'}.pdf`);
      } catch (e) {
          console.error("PDF Export Failed", e);
          alert("PDF生成失败，请重试");
      }
      setExporting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300">
      {/* Modal Window */}
      <div className="w-full max-w-6xl h-[90vh] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-5 bg-slate-800 border-b border-slate-700 flex justify-between items-center shrink-0">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                AI 智能出卷
            </h2>
            <div className="flex gap-2">
                {examPaper && (
                    <>
                        <button 
                            onClick={handleGenerate}
                            className="px-3 py-1.5 rounded-lg text-sm font-medium bg-purple-600/20 text-purple-400 border border-purple-500/50 hover:bg-purple-600 hover:text-white transition-all flex items-center gap-1"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                            换一套
                        </button>
                        <button 
                            onClick={() => setPaperMode(!paperMode)}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${paperMode ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-500/30' : 'bg-slate-700 text-slate-300 hover:text-white hover:bg-slate-600'}`}
                        >
                            {paperMode ? '切换答题模式' : '切换试卷模式'}
                        </button>
                    </>
                )}
                <button onClick={onClose} className="ml-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-full p-1 transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-900 relative">
            {!examPaper ? (
                // Loading / Start Screen
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                    <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center relative">
                         <svg className={`w-12 h-12 text-purple-500 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white mb-2">{loading ? loadingText : '生成高考化学仿真模拟卷'}</h3>
                        <p className="text-slate-400 max-w-md mx-auto">Gemini 将扮演命题组专家，基于元素周期表生成结构严谨的“全国乙卷”风格试题，包含选择、实验大题及选考题。</p>
                    </div>
                    
                    {error && (
                        <div className="bg-red-900/20 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg max-w-sm animate-shake">
                            {error}
                        </div>
                    )}

                    {!loading && (
                        <button 
                            onClick={handleGenerate}
                            className="px-8 py-3 rounded-full font-bold text-white transition-all transform hover:scale-105 shadow-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:shadow-purple-500/30"
                        >
                            {error ? '重试生成' : '开始生成试卷'}
                        </button>
                    )}
                </div>
            ) : paperMode ? (
                // --- WHITE PAPER VIEW (Inside Dark Modal) ---
                <div className="min-h-full w-full py-8 px-4 flex justify-center bg-slate-800">
                    <div ref={examPaperRef} className="bg-white text-black w-full max-w-[210mm] min-h-[297mm] p-10 md:p-14 shadow-2xl rounded-sm font-serif leading-relaxed relative">
                        
                        {/* Header Section */}
                        <div className="text-center mb-8 border-b-2 border-black pb-6">
                            <h1 className="text-2xl md:text-3xl font-bold mb-4 tracking-wide font-sans">{examPaper.title}</h1>
                            <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-sm font-bold font-sans">
                                <span>考试时长: {examPaper.duration}</span>
                                <span>总分: {examPaper.totalScore}分</span>
                                <span>姓名: __________</span>
                            </div>
                        </div>

                        {/* Questions */}
                        <div className="space-y-8">
                            {examPaper.sections.map((section, sIdx) => (
                                <div key={sIdx}>
                                    {/* Section Title */}
                                    <div className="mb-4">
                                        <h3 className="text-lg font-bold font-sans">{section.title} <span className="text-sm font-normal text-gray-600 ml-2">({section.desc})</span></h3>
                                    </div>
                                    
                                    <div className="space-y-6 pl-1">
                                        {section.questions.map((q) => (
                                            <div key={q.id} className="break-inside-avoid">
                                                <div className="flex gap-2">
                                                    <span className="font-bold">{q.id}.</span>
                                                    <div className="flex-1">
                                                        <div className="font-medium text-justify mb-2">
                                                            {q.question}
                                                            {q.type === 'text' && <span className="text-gray-500 text-sm ml-1">({q.score}分)</span>}
                                                        </div>

                                                        {/* Context Block */}
                                                        {q.context && (
                                                            <div className="bg-gray-50 p-3 mb-3 text-sm text-gray-800 border-l-2 border-gray-300 whitespace-pre-wrap leading-relaxed">
                                                                {q.context}
                                                            </div>
                                                        )}

                                                        {/* Options */}
                                                        {q.type === 'choice' && q.options && (
                                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2 text-sm ml-2">
                                                                {q.options.map((opt, i) => (
                                                                    <div key={i}>{opt}</div>
                                                                ))}
                                                            </div>
                                                        )}

                                                        {/* Sub Questions */}
                                                        {q.subQuestions && (
                                                            <div className="mt-3 space-y-4 ml-2">
                                                                {q.subQuestions.map((sq, i) => (
                                                                    <div key={i}>
                                                                        <div className="text-sm mb-6">{sq.id} {sq.text}</div> 
                                                                        {/* Lines for writing answer */}
                                                                        <div className="border-b border-gray-400 w-full mb-1"></div>
                                                                        <div className="border-b border-gray-400 w-full"></div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Footer / Page Number Simulation */}
                        <div className="mt-16 pt-8 border-t border-gray-300 text-center text-xs text-gray-400 font-sans">
                            - 试卷结束 -
                        </div>
                    </div>
                </div>
            ) : (
                // --- INTERACTIVE VIEW (Dark Mode) ---
                <div className="p-6 md:p-10 space-y-8 max-w-4xl mx-auto">
                    <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 text-center backdrop-blur-md">
                        <h1 className="text-xl md:text-2xl font-bold text-white mb-2">{examPaper.title}</h1>
                        <div className="text-slate-400 text-sm space-x-4">
                            <span>⏱️ {examPaper.duration}</span>
                            <span>💯 总分 {examPaper.totalScore}</span>
                        </div>
                        {submitted && (
                            <div className="mt-4 p-3 bg-purple-900/30 border border-purple-500/30 rounded-lg animate-fadeIn">
                                <span className="text-purple-300 font-bold">你的估分: {calculateScore()} 分</span>
                            </div>
                        )}
                    </div>

                    {examPaper.sections.map((section, sIdx) => (
                        <div key={sIdx} className="space-y-6 animate-fadeIn" style={{animationDelay: `${sIdx * 100}ms`}}>
                            <div className="flex items-center gap-4 py-2 border-b border-slate-700">
                                <h2 className="text-lg font-bold text-emerald-400">{section.title}</h2>
                                <span className="text-xs text-slate-500">{section.desc}</span>
                            </div>

                            {section.questions.map((q) => (
                                <div key={q.id} className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm transition-all hover:border-slate-600">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="bg-slate-700 text-slate-300 px-2 py-1 rounded text-xs font-bold">
                                            第 {q.id} 题
                                        </div>
                                        <span className="text-slate-500 text-xs">{q.score} 分</span>
                                    </div>
                                    
                                    <div className="mb-4 text-white">
                                        {q.context && (
                                            <div className="bg-slate-700/30 p-4 rounded-lg mb-3 text-sm text-slate-300 leading-relaxed border-l-2 border-blue-500 whitespace-pre-wrap">
                                                {q.context}
                                            </div>
                                        )}
                                        <h3 className="text-base font-medium leading-relaxed">{q.question}</h3>
                                    </div>

                                    {/* Interaction Area */}
                                    <div className="mb-4">
                                        {q.type === 'choice' && q.options ? (
                                            <div className="grid grid-cols-1 gap-2">
                                                {q.options.map((opt, i) => {
                                                    const label = opt.charAt(0);
                                                    const isSelected = userAnswers[q.id.toString()] === label;
                                                    let btnClass = 'bg-slate-700/50 border-slate-600 text-slate-300 hover:bg-slate-700';
                                                    
                                                    if (isSelected) btnClass = 'bg-blue-600 border-blue-500 text-white';
                                                    if (submitted) {
                                                        if (q.answer === label) btnClass = 'bg-emerald-600/20 border-emerald-500 text-emerald-400';
                                                        else if (isSelected) btnClass = 'bg-red-900/20 border-red-500 text-red-400';
                                                    }

                                                    return (
                                                        <button 
                                                            key={i}
                                                            onClick={() => handleAnswer(q.id.toString(), label)}
                                                            disabled={submitted}
                                                            className={`w-full text-left p-3 rounded-lg border transition-all ${btnClass}`}
                                                        >
                                                            {opt}
                                                        </button>
                                                    )
                                                })}
                                            </div>
                                        ) : q.subQuestions ? (
                                            <div className="space-y-4">
                                                {q.subQuestions.map((sq, i) => {
                                                    const key = `${q.id}_${sq.id}`;
                                                    const val = userAnswers[key] || '';
                                                    return (
                                                        <div key={i}>
                                                            <div className="text-sm text-slate-300 mb-1">{sq.id} {sq.text} <span className="text-xs text-slate-500">({sq.score}分)</span></div>
                                                            <input 
                                                                type="text"
                                                                value={val}
                                                                disabled={submitted}
                                                                onChange={(e) => handleAnswer(key, e.target.value)}
                                                                className={`w-full bg-slate-900 border rounded-lg px-3 py-2 text-white outline-none focus:border-blue-500 ${submitted ? (val ? 'border-slate-600' : 'border-red-500/50') : 'border-slate-600'}`}
                                                                placeholder="在此作答..."
                                                            />
                                                            {submitted && (
                                                                <div className="text-xs text-emerald-400 mt-1 font-mono">参考答案: {sq.answer}</div>
                                                            )}
                                                        </div>
                                                    )
                                                })}
                                            </div>
                                        ) : null}
                                    </div>

                                    {/* Analysis */}
                                    {submitted && (
                                        <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50 text-sm mt-4 animate-fadeIn">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-emerald-400 font-bold">解析:</span>
                                            </div>
                                            <p className="text-slate-400 leading-relaxed">{q.analysis}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            )}
        </div>

        {/* Footer */}
        {examPaper && (
            <div className="p-4 bg-slate-800 border-t border-slate-700 flex justify-center gap-3 shrink-0">
                {paperMode ? (
                    <>
                        <div className="flex gap-2">
                             <button 
                                onClick={handleDownloadImage}
                                disabled={exporting}
                                className="px-6 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-full font-bold shadow-lg flex items-center gap-2 hover:scale-105 transition-transform disabled:opacity-50"
                             >
                                {exporting ? '处理中...' : (
                                    <>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                        下载为图片 (推荐)
                                    </>
                                )}
                             </button>
                             <button 
                                onClick={handleDownloadPDF}
                                disabled={exporting}
                                className="px-6 py-2 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-full font-bold shadow-lg flex items-center gap-2 hover:scale-105 transition-transform disabled:opacity-50"
                             >
                                {exporting ? '处理中...' : (
                                    <>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                                        下载为 PDF
                                    </>
                                )}
                             </button>
                        </div>
                        <button 
                            onClick={() => setPaperMode(false)}
                            className="px-4 py-2 text-slate-400 hover:text-white transition-colors text-sm font-medium"
                        >
                            返回
                        </button>
                    </>
                ) : (
                    <>
                        {!submitted ? (
                            <button 
                                onClick={() => setSubmitted(true)}
                                className="px-6 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-bold hover:shadow-lg transition-transform hover:-translate-y-0.5"
                            >
                                提交试卷
                            </button>
                        ) : (
                            <button 
                                onClick={handleGenerate}
                                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium transition-colors shadow-lg hover:shadow-purple-500/30"
                            >
                                再出一套
                            </button>
                        )}
                    </>
                )}
            </div>
        )}
      </div>
    </div>
  );
};

export default AIExamModal;
