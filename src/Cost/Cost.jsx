import React from "react";
import {
  TrendingUp,
  DollarSign,
  BarChart3,
  CheckCircle,
  Clock,
  Calculator
} from "lucide-react";
import "./Cost.css";

export default function Cost() {
  const monthsData = [
    { month: "Enero", tiempoExtra: "12%", costosVariables: "85K", cotizadoVsReal: "98%", pdiProductivity: "88%", scrap: "2.1%", kontane: "92%" },
    { month: "Febrero", tiempoExtra: "10%", costosVariables: "82K", cotizadoVsReal: "99%", pdiProductivity: "90%", scrap: "1.8%", kontane: "93%" },
    { month: "Marzo", tiempoExtra: "11%", costosVariables: "87K", cotizadoVsReal: "97%", pdiProductivity: "89%", scrap: "2.0%", kontane: "91%" },
    { month: "Abril", tiempoExtra: "9%", costosVariables: "83K", cotizadoVsReal: "98%", pdiProductivity: "91%", scrap: "1.7%", kontane: "94%" },
    { month: "Mayo", tiempoExtra: "8%", costosVariables: "80K", cotizadoVsReal: "99%", pdiProductivity: "93%", scrap: "1.5%", kontane: "95%" },
    { month: "Junio", tiempoExtra: "7%", costosVariables: "78K", cotizadoVsReal: "100%", pdiProductivity: "94%", scrap: "1.3%", kontane: "96%" },
    { month: "Julio", tiempoExtra: "9%", costosVariables: "81K", cotizadoVsReal: "98%", pdiProductivity: "92%", scrap: "1.6%", kontane: "93%" },
    { month: "Agosto", tiempoExtra: "6%", costosVariables: "75K", cotizadoVsReal: "99%", pdiProductivity: "95%", scrap: "1.2%", kontane: "97%" },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="dashboard-logo">C</div>
        <div>
          <h1>COST 2025</h1>
          <p>Costos</p>
        </div>
      </div>

      <div className="cards">
        <div className="card">
          <div className="card-label">
            <span>YTD Tiempo Extra</span>
            <Clock className="icon blue" />
          </div>
          <p className="card-value">9.4%</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>Costos Variables</span>
            <DollarSign className="icon orange" />
          </div>
          <p className="card-value">$81.6K</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>Cotizado vs Real</span>
            <BarChart3 className="icon purple" />
          </div>
          <p className="card-value">98.4%</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>PDI Productivity</span>
            <TrendingUp className="icon green" />
          </div>
          <p className="card-value">91.6%</p>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>KPI</th>
              {monthsData.map((data, i) => (
                <th key={i}>{data.month}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>TIEMPO EXTRA</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.tiempoExtra}</td>
              ))}
            </tr>
            <tr>
              <td>COSTOS VARIABLES</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.costosVariables}</td>
              ))}
            </tr>
            <tr>
              <td>COTIZADO VS REAL</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.cotizadoVsReal}</td>
              ))}
            </tr>
            <tr>
              <td>PDI PRODUCTIVITY</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.pdiProductivity}</td>
              ))}
            </tr>
            <tr>
              <td>SCRAP</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.scrap}</td>
              ))}
            </tr>
            <tr>
              <td>KONTANE</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.kontane}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="quarter-cards">
        <div className="quarter-card">
          <p className="label">Q1</p>
          <p className="value">11.0%</p>
        </div>
        <div className="quarter-card">
          <p className="label">Q2</p>
          <p className="value">8.0%</p>
        </div>
        <div className="quarter-card">
          <p className="label">Q3</p>
          <p className="value">8.5%</p>
        </div>
        <div className="quarter-card">
          <p className="label">YTD</p>
          <p className="value">9.4%</p>
        </div>
      </div>
    </div>
  );
}
