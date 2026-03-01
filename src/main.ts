import './style.css'
import { fetchRealData } from './data'
import type { CandleData } from './data'
import { renderChart, renderPortfolioChart } from './chart'
import { getNewsForDate } from './news'

let allData: CandleData[] = [];
let cash = 100000;
let shares: { [symbol: string]: number } = { 'sp500': 0, 'aapl': 0, 'msft': 0, 'nvda': 0, 'tsla': 0 };
let totalCost: { [symbol: string]: number } = { 'sp500': 0, 'aapl': 0, 'msft': 0, 'nvda': 0, 'tsla': 0 };
let portfolioHistory: { date: Date, total: number }[] = [];
let currentSymbol = 'sp500';
let currentIndex = 0;
const WINDOW_SIZE = 120;

const symbols = [
  { id: 'sp500', name: 'S&P 500' },
  { id: 'aapl', name: 'Apple' },
  { id: 'msft', name: 'Microsoft' },
  { id: 'nvda', name: 'Nvidia' },
  { id: 'tsla', name: 'Tesla' }
];

async function init() {
  try {
    await loadStock(currentSymbol);
    renderYearSelector();
  } catch (e) {
    document.body.innerHTML = "<h1>Failed to load data / 載入失敗</h1>";
  }
}

async function loadStock(symbol: string) {
  currentSymbol = symbol;
  allData = await fetchRealData(symbol, 39000);
}

function calculateRSI(data: CandleData[]): number {
  if (data.length < 15) return 50;
  const recent = data.slice(-15);
  let gains = 0, losses = 0;
  for (let i = 0; i < 14; i++) {
    const diff = recent[i+1].close - recent[i].close;
    if (diff >= 0) gains += diff; else losses -= diff;
  }
  const avgGains = gains / 14;
  const avgLosses = losses / 14 || 0.0001;
  return 100 - (100 / (1 + (avgGains / avgLosses)));
}

function renderYearSelector() {
  const years = [...new Set(allData.map(d => d.date.getFullYear()))].filter(y => y >= 2000).sort((a,b) => b-a);
  const app = document.querySelector<HTMLDivElement>('#app')!;
  
  app.innerHTML = `
    <div class="container welcome">
      <h1>💰 US Equity Simulator / 美股理財模擬器</h1>
      <p>Choose a starting year / 選擇起始年份：</p>
      <div class="year-grid">${years.map(y => `<button class="year-btn" data-year="${y}">${y}</button>`).join('')}</div>
    </div>
  `;

  document.querySelectorAll('.year-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const year = parseInt((e.target as HTMLButtonElement).dataset.year!);
      currentIndex = allData.findIndex(d => d.date.getFullYear() === year);
      if (currentIndex === -1) currentIndex = 0;
      resetGame();
      updateUI();
    });
  });
}

function resetGame() {
  cash = 100000;
  portfolioHistory = [];
  Object.keys(shares).forEach(s => { shares[s] = 0; totalCost[s] = 0; });
}

function updateUI() {
  if (!allData[currentIndex]) return;
  const currentCandle = allData[currentIndex];
  
  const curShares = shares[currentSymbol];
  const curCost = totalCost[currentSymbol];
  const stockValue = curShares * currentCandle.close;
  const totalAccountValue = cash + stockValue;
  
  if (portfolioHistory.length === 0 || portfolioHistory[portfolioHistory.length-1].date.getTime() !== currentCandle.date.getTime()) {
    portfolioHistory.push({ date: currentCandle.date, total: totalAccountValue });
  }

  const cashPercent = (cash / totalAccountValue) * 100;
  const stockPercent = (stockValue / totalAccountValue) * 100;
  const avgPrice = curShares > 0 ? curCost / curShares : 0;
  const plPercent = curCost > 0 ? ((stockValue - curCost) / curCost) * 100 : 0;

  const chartData = allData.slice(Math.max(0, currentIndex - WINDOW_SIZE), currentIndex + 1);
  const rsi = calculateRSI(chartData);
  const news = getNewsForDate(currentCandle.date);

  const app = document.querySelector<HTMLDivElement>('#app')!;
  app.innerHTML = `
    <div class="container dashboard">
      <div class="top-row">
        <div class="date-display">
          <label>Current Date / 當前日期</label>
          <span class="date-value">${currentCandle.date.getFullYear()} / ${(currentCandle.date.getMonth() + 1)} / ${currentCandle.date.getDate()}</span>
        </div>
        <div class="account-summary">
          <div class="main-total">
            <label>Total Assets / 總資產</label>
            <span class="total-value">$${totalAccountValue.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
          </div>
          <div class="breakdown">
            <span>Cash: $${cash.toLocaleString()} (${cashPercent.toFixed(0)}%)</span>
            <span>Stock: $${stockValue.toLocaleString()} (${stockPercent.toFixed(0)}%)</span>
          </div>
        </div>
        <div class="header-actions">
          <select id="stock-selector">
            ${symbols.map(s => `<option value="${s.id}" ${s.id === currentSymbol ? 'selected' : ''}>${s.name}</option>`).join('')}
          </select>
          <button id="reset-game" class="small-btn">Change Year / 更換年份</button>
        </div>
      </div>

      <div class="main-grid">
        <div class="left-col">
          <div class="metric-bar">
             <div class="metric">
                <label>P/L (${currentSymbol.toUpperCase()}) / 盈虧</label>
                <span class="${plPercent >= 0 ? 'pos' : 'neg'}">${plPercent.toFixed(2)}%</span>
             </div>
             <div class="metric">
                <label>RSI (14) / 強弱指標</label>
                <span class="${rsi < 30 ? 'pos' : rsi > 70 ? 'neg' : ''}">${rsi.toFixed(1)}</span>
             </div>
          </div>
          <div id="chart-container"></div>
          
          <div class="controls-grid">
            <div class="control-group">
              <label>BUY / 買入</label>
              <div class="btn-row">
                <button id="buy-1" class="buy">1</button>
                <button id="buy-10" class="buy">10</button>
                <button id="buy-all" class="buy">ALL</button>
              </div>
            </div>
            <div class="control-group">
              <label>SELL / 賣出</label>
              <div class="btn-row">
                <button id="sell-1" class="sell">1</button>
                <button id="sell-10" class="sell">10</button>
                <button id="sell-all" class="sell">ALL</button>
              </div>
            </div>
            <div class="control-group">
              <label>TIME / 時間</label>
              <div class="btn-row">
                <button id="next-btn" class="next">Next Day</button>
                <button id="skip-btn" class="next">Week</button>
              </div>
            </div>
          </div>
        </div>

        <div class="right-col">
          <div id="portfolio-history-chart"></div>
          <div class="news-section">
            <label>Market News / 市場新聞</label>
            ${news ? `<div class="news-box ${news.sentiment}"><p>${news.headline}</p></div>` : '<p class="no-news">No major news / 今日無重大新聞</p>'}
          </div>
          <div class="position-info">
             <p>Price / 價格: <b>$${currentCandle.close.toFixed(2)}</b></p>
             <p>Shares / 持股: <b>${curShares}</b></p>
             <p>Cost / 成本: <b>$${avgPrice.toFixed(2)}</b></p>
          </div>
        </div>
      </div>
    </div>
  `;

  renderChart(document.querySelector<HTMLDivElement>('#chart-container')!, chartData, avgPrice);
  renderPortfolioChart(document.querySelector<HTMLDivElement>('#portfolio-history-chart')!, portfolioHistory);

  // Attach Listeners
  document.querySelector('#stock-selector')?.addEventListener('change', async (e) => {
    const oldDate = allData[currentIndex].date;
    await loadStock((e.target as HTMLSelectElement).value);
    currentIndex = allData.findIndex(d => d.date >= oldDate);
    if (currentIndex === -1) currentIndex = 0;
    updateUI();
  });

  const handleBuy = (amount: number) => {
    const cost = currentCandle.close * amount;
    if (cash >= cost) { cash -= cost; shares[currentSymbol] += amount; totalCost[currentSymbol] += cost; updateUI(); }
  };

  const handleSell = (amount: number) => {
    if (shares[currentSymbol] >= amount) {
      cash += currentCandle.close * amount;
      const costPerShare = totalCost[currentSymbol] / shares[currentSymbol];
      totalCost[currentSymbol] -= costPerShare * amount;
      shares[currentSymbol] -= amount;
      if (shares[currentSymbol] === 0) totalCost[currentSymbol] = 0;
      updateUI();
    }
  };

  document.querySelector('#buy-1')?.addEventListener('click', () => handleBuy(1));
  document.querySelector('#buy-10')?.addEventListener('click', () => handleBuy(10));
  document.querySelector('#buy-all')?.addEventListener('click', () => {
    const max = Math.floor(cash / currentCandle.close);
    if (max > 0) handleBuy(max);
  });

  document.querySelector('#sell-1')?.addEventListener('click', () => handleSell(1));
  document.querySelector('#sell-10')?.addEventListener('click', () => handleSell(10));
  document.querySelector('#sell-all')?.addEventListener('click', () => {
    if (shares[currentSymbol] > 0) handleSell(shares[currentSymbol]);
  });

  document.querySelector('#next-btn')?.addEventListener('click', () => { if (currentIndex < allData.length - 1) { currentIndex++; updateUI(); } });
  document.querySelector('#skip-btn')?.addEventListener('click', () => { currentIndex = Math.min(currentIndex + 5, allData.length - 1); updateUI(); });
  document.querySelector('#reset-game')?.addEventListener('click', renderYearSelector);
}

init();
