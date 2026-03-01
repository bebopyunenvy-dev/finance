# Project Prompt History / 專案提示歷史

This file serves as a ledger of the prompts that shaped this project, documenting the evolution of ideas and their impact on the final architecture.
本檔案作為引導專案成型的提示記錄，記錄了想法的演變及其對最終架構的影響。

## Session Timeline / 對話時間軸

1. **The Vision / 願景**: 
   - *Prompt*: "We're trying to create a new game to learn something... answer back to me in both english and mandarin."
   - *Impact*: Established the bilingual nature of the project and the educational goal.

2. **The Subject / 主題**: 
   - *Prompt*: "let's do one that helps us learn how to manage our finances... savings, buying US equities, or paying down debt."
   - *Impact*: Narrowed the scope to financial literacy and instrument management.

3. **The Prototype / 原型**: 
   - *Prompt*: "help people learn how to read candlestick diagrams... pull in the sp500... create a candlestick in d3."
   - *Impact*: Defined the tech stack (D3, TypeScript, Vite) and the primary visualization type.

4. **Real Data / 真實數據**: 
   - *Prompt*: "get me REAL data... Yahoo Finance or another dataset... last 30 years."
   - *Impact*: Shifted from mocked data to actual historical S&P 500 and equity CSVs, adding 30 years of history.

5. **Gamification / 遊戲化**: 
   - *Prompt*: "I am a beginner, I need a game-like way to make it easier to learn how to buy and sell."
   - *Impact*: Introduced the 20MA Trend Line, Average Cost Line, and Profit/Loss indicators.

6. **Risk Management / 風險管理**: 
   - *Prompt*: "I need profit-taking/stop-loss reminder function."
   - *Impact*: Implemented customizable TP/SL triggers with visual alerts.

7. **Scaling Up / 擴大規模**: 
   - *Prompt*: "i want add more great company could you recommend me... need buy 1, 10, all, sell 1, 10, all."
   - *Impact*: Expanded to a multi-stock shared-cash simulator (AAPL, MSFT, NVDA, TSLA) with granular trading controls.

8. **Market Insights / 市場洞察**: 
   - *Prompt*: "US stocks fell recently, how do I know if I can buy in?"
   - *Impact*: Added professional indicators like RSI (14) and Bollinger Bands to help identify oversold/overbought conditions.

9. **The Professional Dashboard / 專業儀表板**: 
   - *Prompt*: "Enhance our UI... second smaller graph showing account balance changing over time... clear account size... breakdown in %... English/Mandarin."
   - *Impact*: Finalized the current dual-chart layout with total account history tracking and full bilingual metrics.
