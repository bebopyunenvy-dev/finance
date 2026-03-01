export interface NewsEvent {
  date: string;
  headline: string;
  sentiment: 'positive' | 'negative' | 'neutral';
}

export const historicalNews: NewsEvent[] = [
  { date: '1997-07-02', headline: 'Asian Financial Crisis begins in Thailand / 亞洲金融風暴從泰國開始', sentiment: 'negative' },
  { date: '1998-08-17', headline: 'Russian ruble devalued; LTCM crisis / 俄羅斯盧布貶值；長期資本管理公司危機', sentiment: 'negative' },
  { date: '2000-03-10', headline: 'Dot-com bubble peaks / 網路泡沫達到頂峰', sentiment: 'neutral' },
  { date: '2001-09-11', headline: '9/11 Terrorist Attacks / 911 恐怖攻擊事件', sentiment: 'negative' },
  { date: '2008-09-15', headline: 'Lehman Brothers files for bankruptcy / 雷曼兄弟申請破產', sentiment: 'negative' },
  { date: '2009-03-09', headline: 'Market bottoms out after Financial Crisis / 金融海嘯後股市見底', sentiment: 'positive' },
  { date: '2011-08-05', headline: 'S&P downgrades US credit rating / 標準普爾下調美國信用評級', sentiment: 'negative' },
  { date: '2015-08-24', headline: 'Chinese stock market crash / 中國股市崩盤', sentiment: 'negative' },
  { date: '2016-06-23', headline: 'UK votes for Brexit / 英國投票通過脫歐', sentiment: 'negative' },
  { date: '2020-03-11', headline: 'WHO declares COVID-19 a pandemic / 世衛組織宣布新冠肺炎為大流行', sentiment: 'negative' },
  { date: '2020-03-23', headline: 'Fed announces unlimited QE / 聯準會宣布無限量量化寬鬆', sentiment: 'positive' },
  { date: '2022-02-24', headline: 'Russia invades Ukraine / 俄羅斯入侵烏克蘭', sentiment: 'negative' },
  { date: '2023-11-30', headline: 'AI boom accelerates; S&P near record highs / AI 熱潮加速；標普 500 逼近歷史高點', sentiment: 'positive' },
  { date: '2024-09-18', headline: 'Fed cuts rates by 50 basis points / 聯準會降息 2 碼', sentiment: 'positive' }
];

export function getNewsForDate(date: Date): NewsEvent | undefined {
  const dateString = date.toISOString().split('T')[0];
  // Find news on or slightly before this date to make it feel responsive
  return historicalNews.find(n => n.date === dateString);
}
