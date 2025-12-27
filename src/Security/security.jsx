import React from "react";
import {
  TrendingUp,
  AlertCircle,
  BarChart3,
  CheckCircle,
} from "lucide-react";
import SecurityAnimation from "./SecurityAnimation";
import "./Security.css";

export default function Security() {
  const monthsData = [
    { month: "Enero", percentage: "61.86%", riesgos: 20, riesgos_elim: 20, ss: "N/A", accidente: 0, auditoria: "0.3%" },
    { month: "Febrero", percentage: "70.39%", riesgos: 20, riesgos_elim: 20, ss: "N/A", accidente: 0, auditoria: "0.3%" },
    { month: "Marzo", percentage: "64.48%", riesgos: 20, riesgos_elim: 20, ss: "2.45", accidente: 0, auditoria: "0.3%" },
    { month: "Abril", percentage: "72.04%", riesgos: 20, riesgos_elim: 20, ss: "1.8", accidente: 0, auditoria: "0.3%" },
    { month: "Mayo", percentage: "70.15%", riesgos: 20, riesgos_elim: 20, ss: "2.7", accidente: 0, auditoria: "0.3%" },
    { month: "Junio", percentage: "72.17%", riesgos: 20, riesgos_elim: 20, ss: "3.3", accidente: 0, auditoria: "0.3%" },
    { month: "Julio", percentage: "74.63%", riesgos: 20, riesgos_elim: 20, ss: "3.4", accidente: 0, auditoria: "0.3%" },
    { month: "Agosto", percentage: "41.40%", riesgos: 20, riesgos_elim: 20, ss: "3.3", accidente: 0, auditoria: "0.3%" },
  ];

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-top">
            <div className="dashboard-logo">S</div>
            <div>
              <h1>SECURITY 2025</h1>
              <p>Seguridad y Salud en el Trabajo</p>
            </div>
          </div>
          <div className="security-animation-placeholder">
            <SecurityAnimation />
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="cards">
        <div className="card">
          <div className="card-label">
            <span>YTD General</span>
            <TrendingUp className="icon blue" />
          </div>
          <p className="card-value">58.92%</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>Riesgos Detectados</span>
            <AlertCircle className="icon orange" />
          </div>
          <p className="card-value">20</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>5S Score</span>
            <BarChart3 className="icon purple" />
          </div>
          <p className="card-value">3.4</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>Accidentes</span>
            <CheckCircle className="icon green" />
          </div>
          <p className="card-value">0</p>
        </div>
      </div>

      {/* Tabla principal */}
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
              <td>Total %</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.percentage}</td>
              ))}
            </tr>
            <tr>
              <td>Riesgos Detectados</td>
              {monthsData.map((d, i) => (
                <td key={i}>
                  <span className="pill blue">{d.riesgos}</span>
                </td>
              ))}
            </tr>
            <tr>
              <td>Riesgos Eliminados</td>
              {monthsData.map((d, i) => (
                <td key={i}>
                  <span className="pill blue">{d.riesgos_elim}</span>
                </td>
              ))}
            </tr>
            <tr>
              <td>5S Score</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.ss}</td>
              ))}
            </tr>
            <tr>
              <td>Accidentes</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.accidente}</td>
              ))}
            </tr>
            <tr>
              <td>Auditoría Interna</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.auditoria}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Tarjetas de resumen */}
      <div className="quarter-cards">
        <div className="quarter-card">
          <p className="label">Q1</p>
          <p className="value">65.58%</p>
        </div>
        <div className="quarter-card">
          <p className="label">Q2</p>
          <p className="value">71.16%</p>
        </div>
        <div className="quarter-card">
          <p className="label">Q3</p>
          <p className="value">39.73%</p>
        </div>
        <div className="quarter-card">
          <p className="label">YTD</p>
          <p className="value">58.92%</p>
        </div>
      </div>
    </div>
  );
}
