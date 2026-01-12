
import React, { useState, useEffect } from 'react';
import { Clock, ChevronRight, ExternalLink, Activity, Info, ShieldCheck } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { api } from '../../api/api';
import { NewsArticle } from '../../types/News';

interface Props {
  symbol: string;
}

export const NewsFeed: React.FC<Props> = ({ symbol }) => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        const data = await api.getNews(symbol);
        setArticles(data);
        setLoading(false);
      } catch (err) {
        setLoading(false);
      }
    };
    fetchNews();
    setExpandedId(null);
  }, [symbol]);

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'POSITIVE': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      case 'NEGATIVE': return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
      default: return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
    }
  };

  if (loading) return <div className="p-10 text-center text-[10px] text-zinc-500 uppercase tracking-widest animate-pulse">Synchronizing Intelligence...</div>;

  return (
    <Card 
      title="Intel Stream V4.2" 
      subtitle={`Live signals for ${symbol}`}
      headerAction={
        <div className="flex items-center gap-2 px-2 py-1 bg-blue-500/5 rounded-md border border-blue-500/10">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]"></div>
          <span className="text-[9px] font-black text-blue-500/80 uppercase tracking-widest">LIVE</span>
        </div>
      }
    >
      <div className="space-y-4">
        {articles.map((article) => {
          const isExpanded = expandedId === article.id;
          
          return (
            <div 
              key={article.id}
              className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                isExpanded 
                ? 'bg-zinc-900 border-zinc-700' 
                : 'bg-zinc-900/30 border-zinc-800/60 hover:border-zinc-700'
              }`}
            >
              <button 
                onClick={() => setExpandedId(isExpanded ? null : article.id)}
                className="w-full text-left p-4"
              >
                <div className="flex justify-between items-center gap-4 mb-2">
                  <div className={`px-2 py-0.5 rounded border text-[8px] font-black uppercase tracking-widest ${getSentimentColor(article.sentiment)}`}>
                    {article.sentiment}
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] text-zinc-600 font-bold uppercase">
                    <Clock size={10} />
                    {article.timestamp}
                  </div>
                </div>
                
                <h4 className={`text-xs font-bold tracking-tight mb-2 transition-colors leading-snug ${isExpanded ? 'text-white' : 'text-zinc-300'}`}>
                  {article.headline}
                </h4>
                
                {!isExpanded && (
                  <p className="text-[10px] text-zinc-500 leading-relaxed line-clamp-2 font-medium">
                    {article.snippet}
                  </p>
                )}

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                     <ShieldCheck size={10} className="text-zinc-700" />
                     <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">{article.source}</span>
                  </div>
                  <div className={`transition-transform duration-300 ${isExpanded ? 'rotate-90 text-blue-500' : 'text-zinc-700'}`}>
                    <ChevronRight size={14} />
                  </div>
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 pb-5">
                  <div className="h-px bg-zinc-800/80 mb-4"></div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed mb-5 italic font-medium">
                    {article.content}
                  </p>
                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white text-[9px] font-black uppercase tracking-widest rounded-lg transition-all flex items-center justify-center gap-2 active:scale-95">
                      <Activity size={10} /> ANALYTICS
                    </button>
                    <button className="p-2 bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white rounded-lg transition-all active:scale-95">
                      <ExternalLink size={12} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-3 bg-zinc-900/40 border border-dashed border-zinc-800/80 rounded-xl flex items-start gap-2 mt-6">
        <Info size={12} className="text-zinc-700 flex-shrink-0 mt-0.5" />
        <p className="text-[8px] text-zinc-600 font-bold uppercase tracking-tight leading-relaxed italic">
          Sentinel intel streams are backend-verified cross-asset detections.
        </p>
      </div>
    </Card>
  );
};
