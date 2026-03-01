import * as d3 from 'd3';
import type { CandleData } from './data';

export function renderChart(container: HTMLElement, data: CandleData[], avgPrice?: number) {
  if (!container || data.length === 0) return;
  
  container.innerHTML = '';
  const margin = { top: 20, right: 30, bottom: 80, left: 60 };
  const width = Math.max(container.clientWidth - margin.left - margin.right, 200);
  const height = 400 - margin.top - margin.bottom;

  const svg = d3.select(container)
    .append('svg')
    .attr('width', width + margin.left + margin.right)
    .attr('height', height + margin.top + margin.bottom)
    .append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  const x = d3.scaleBand()
    .domain(data.map(d => d.date.toLocaleDateString()))
    .range([0, width])
    .padding(0.2);

  const minLow = d3.min(data, d => d.low) || 0;
  const maxHigh = d3.max(data, d => d.high) || 100;

  const y = d3.scaleLinear()
    .domain([minLow * 0.98, maxHigh * 1.02])
    .range([height, 0]);

  // Axes
  svg.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(x).tickValues(x.domain().filter((_, i, arr) => !(i % Math.ceil(arr.length/8))))).selectAll("text").style("text-anchor", "end").attr("transform", "rotate(-35)");
  svg.append('g').call(d3.axisLeft(y).tickFormat(d => `$${d}`));

  // BB & Trend
  if (data.length > 20) {
    const bbData = data.map((d, i) => {
      if (i < 20) return null;
      const slice = data.slice(i - 20, i);
      const ma = slice.reduce((sum, c) => sum + c.close, 0) / 20;
      const stdDev = Math.sqrt(slice.reduce((sum, c) => sum + Math.pow(c.close - ma, 2), 0) / 20);
      return { date: d.date, upper: ma + 2 * stdDev, lower: ma - 2 * stdDev, ma };
    }).filter(d => d !== null) as any[];

    if (bbData.length > 0) {
      const area = d3.area<any>().x(d => x(d.date.toLocaleDateString())! + x.bandwidth() / 2).y0(d => y(d.upper)).y1(d => y(d.lower));
      svg.append('path').datum(bbData).attr('fill', 'rgba(100, 100, 255, 0.08)').attr('d', area);
      const line = d3.line<any>().x(d => x(d.date.toLocaleDateString())! + x.bandwidth() / 2).y(d => y(d.ma));
      svg.append('path').datum(bbData).attr('fill', 'none').attr('stroke', '#ff9800').attr('stroke-width', 1.5).attr('d', line);
    }
  }

  // Cost line
  if (avgPrice && avgPrice > 0) {
    svg.append('line').attr('x1', 0).attr('x2', width).attr('y1', y(avgPrice)).attr('y2', y(avgPrice)).attr('stroke', '#2196f3').attr('stroke-dasharray', '4,4').attr('stroke-width', 2);
    svg.append('text').attr('x', 5).attr('y', y(avgPrice) - 5).attr('fill', '#2196f3').style('font-size', '10px').text('My Cost / 持倉成本');
  }

  // Candles
  svg.selectAll('.wick').data(data).enter().append('line').attr('x1', d => x(d.date.toLocaleDateString())! + x.bandwidth() / 2).attr('x2', d => x(d.date.toLocaleDateString())! + x.bandwidth() / 2).attr('y1', d => y(d.low)).attr('y2', d => y(d.high)).attr('stroke', '#666');
  svg.selectAll('.candle').data(data).enter().append('rect').attr('x', d => x(d.date.toLocaleDateString())!).attr('y', d => y(Math.max(d.open, d.close))).attr('width', x.bandwidth()).attr('height', d => Math.abs(y(d.open) - y(d.close)) || 1).attr('fill', d => d.close > d.open ? '#26a69a' : '#ef5350');

  if (data.length > 14) renderRSI(svg, data, x, width, height);
}

function renderRSI(svg: any, data: CandleData[], x: any, width: number, height: number) {
  const rsiHeight = 50;
  const rsiY = height + 40;
  const rsiData = data.map((d, i) => {
    if (i < 14) return null;
    let gains = 0, losses = 0;
    for (let j = i - 14; j < i; j++) {
      const diff = data[j+1].close - data[j].close;
      if (diff >= 0) gains += diff; else losses -= diff;
    }
    const rs = (gains / 14) / (losses / 14 || 1);
    return { date: d.date, value: 100 - (100 / (1 + rs)) };
  }).filter(d => d !== null) as any[];

  const rsiScale = d3.scaleLinear().domain([0, 100]).range([rsiY + rsiHeight, rsiY]);
  [30, 70].forEach(v => svg.append('line').attr('x1', 0).attr('x2', width).attr('y1', rsiScale(v)).attr('y2', rsiScale(v)).attr('stroke', '#444').attr('stroke-dasharray', '2,2'));
  const rsiLine = d3.line<any>().x(d => x(d.date.toLocaleDateString())! + x.bandwidth() / 2).y(d => rsiScale(d.value));
  svg.append('path').datum(rsiData).attr('fill', 'none').attr('stroke', '#e91e63').attr('stroke-width', 1.5).attr('d', rsiLine);
}

export function renderPortfolioChart(container: HTMLElement, history: { date: Date, total: number }[]) {
  if (!container || history.length === 0) return;
  container.innerHTML = '';
  
  const margin = { top: 10, right: 10, bottom: 20, left: 50 };
  const width = container.clientWidth - margin.left - margin.right;
  const height = 150 - margin.top - margin.bottom;

  const svg = d3.select(container)
    .append('svg')
    .attr('width', width + margin.left + margin.right)
    .attr('height', height + margin.top + margin.bottom)
    .append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  const x = d3.scaleTime()
    .domain(d3.extent(history, d => d.date) as [Date, Date])
    .range([0, width]);

  const y = d3.scaleLinear()
    .domain([
      d3.min(history, d => d.total)! * 0.95,
      d3.max(history, d => d.total)! * 1.05
    ])
    .range([height, 0]);

  svg.append('g').attr('transform', `translate(0,${height})`).call(d3.axisBottom(x).ticks(5));
  svg.append('g').call(d3.axisLeft(y).ticks(3).tickFormat(d => `$${d3.format(".2s")(d as number)}`));

  const line = d3.line<any>().x(d => x(d.date)).y(d => y(d.total));
  
  svg.append('path').datum(history).attr('fill', 'none').attr('stroke', '#448aff').attr('stroke-width', 2).attr('d', line);
  
  svg.append('text').attr('x', width/2).attr('y', 0).attr('text-anchor', 'middle').attr('fill', '#888').style('font-size', '10px').text('Account History / 帳戶歷史');
}
