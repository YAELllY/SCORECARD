import React from "react";
import {
  TrendingUp,
  MessageCircle,
  Settings,
  GraduationCap,
  Activity,
  Users
} from "lucide-react";
import "./Morale.css";

export default function Morale() {
  const monthsData = [
    { month: "Enero", sugerencias: "25", sistemaIntegrado: "65%", capacitacionTecnica: "70%", gembmaOpex: "4.2", oneOne: "85%", pplp: "78%" },
    { month: "Febrero", sugerencias: "28", sistemaIntegrado: "68%", capacitacionTecnica: "72%", gembmaOpex: "4.5", oneOne: "87%", pplp: "80%" },
    { month: "Marzo", sugerencias: "32", sistemaIntegrado: "72%", capacitacionTecnica: "75%", gembmaOpex: "4.8", oneOne: "88%", pplp: "82%" },
    { month: "Abril", sugerencias: "30", sistemaIntegrado: "70%", capacitacionTecnica: "73%", gembmaOpex: "4.6", oneOne: "86%", pplp: "81%" },
    { month: "Mayo", sugerencias: "35", sistemaIntegrado: "74%", capacitacionTecnica: "78%", gembmaOpex: "5.0", oneOne: "89%", pplp: "85%" },
    { month: "Junio", sugerencias: "38", sistemaIntegrado: "76%", capacitacionTecnica: "80%", gembmaOpex: "5.2", oneOne: "90%", pplp: "87%" },
    { month: "Julio", sugerencias: "33", sistemaIntegrado: "73%", capacitacionTecnica: "76%", gembmaOpex: "4.9", oneOne: "88%", pplp: "83%" },
    { month: "Agosto", sugerencias: "40", sistemaIntegrado: "78%", capacitacionTecnica: "82%", gembmaOpex: "5.4", oneOne: "92%", pplp: "89%" },
  ];

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-logo">M</div>
        <div>
          <h1>MORALE 2025</h1>
          <p>Moral</p>
        </div>
      </div>

      {/* Cards */}
      <div className="cards">
        <div className="card">
          <div className="card-label">
            <span>YTD Sugerencias</span>
            <MessageCircle className="icon blue" />
          </div>
          <p className="card-value">32.6</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>Sistema Integrado</span>
            <Settings className="icon orange" />
          </div>
          <p className="card-value">73.3%</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>Capacitación Técnica</span>
            <GraduationCap className="icon purple" />
          </div>
          <p className="card-value">77.0%</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>ONE ONE</span>
            <TrendingUp className="icon green" />
          </div>
          <p className="card-value">88.7%</p>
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
              <td>SUGERENCIAS</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.sugerencias}</td>
              ))}
            </tr>
            <tr>
              <td>SISTEMA INTEGRADO</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.sistemaIntegrado}</td>
              ))}
            </tr>
            <tr>
              <td>CAPACITACION TECNICA</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.capacitacionTecnica}</td>
              ))}
            </tr>
            <tr>
              <td>GEMBA OPEX</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.gembmaOpex}</td>
              ))}
            </tr>
            <tr>
              <td>ONE ONE</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.oneOne}</td>
              ))}
            </tr>
            <tr>
              <td>PPLP</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.pplp}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Tarjetas de resumen */}
      <div className="quarter-cards">
        <div className="quarter-card">
          <p className="label">Q1</p>
          <p className="value">28.3</p>
        </div>
        <div className="quarter-card">
          <p className="label">Q2</p>
          <p className="value">34.3</p>
        </div>
        <div className="quarter-card">
          <p className="label">Q3</p>
          <p className="value">35.3</p>
        </div>
        <div className="quarter-card">
          <p className="label">YTD</p>
          <p className="value">32.6</p>
        </div>
      </div>
    </div>
  );
}