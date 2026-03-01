# Project Requirements / 專案需求

## Core Objective / 核心目標
Create a professional-grade financial education simulator that allows users to practice trading US equities using real historical data, focusing on risk management and technical analysis.
建立一個專業級的金融教育模擬器，讓使用者能夠利用真實歷史數據練習美股交易，並專注於風險管理與技術分析。

## Functional Requirements / 功能需求
1. **Data Authenticity / 數據真實性**: Use real OHLC (Open, High, Low, Close) historical data for S&P 500 and major stocks.
2. **Trading Mechanics / 交易機制**: 
   - Buy/Sell in increments of 1, 10, or ALL.
   - Shared cash pool across multiple assets.
   - Real-time cost basis and P/L calculation.
3. **Risk Management / 風險管理**: 
   - Customizable Take Profit (TP) and Stop Loss (SL) triggers.
   - Visual indicators for entry price and price trends (20MA, Bollinger Bands).
4. **Analysis Tools / 分析工具**:
   - Candlestick charts with technical indicators.
   - RSI (Relative Strength Index) for momentum analysis.
5. **Portfolio Tracking / 投資組合追蹤**:
   - Continuous tracking of account balance (Cash + Market Value).
   - Historical performance visualization.

## UI/UX Requirements / 介面需求
1. **Bilingual Support / 雙語支援**: Every label and instruction must be in both English and Mandarin (繁體中文).
2. **Dashboard Clarity / 儀表板清晰度**:
   - Primary Chart: Candlestick chart for the selected stock.
   - Secondary Chart: Smaller line chart showing total account balance over time.
   - Metrics: Clear display of Total Account Size, Cash vs. Stocks (Nominal & %).
3. **Responsiveness / 響應式設計**: Modern, dark-themed interface optimized for desktop interaction.
4. **Feedback / 反饋**: Visual alerts for profit targets, stop losses, and news events.
