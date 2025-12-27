import React from "react";
import {
  TrendingUp,
  Recycle,
  Zap,
  Droplets,
  Leaf,
  Wind
} from "lucide-react";
import "./Environment.css";

export default function Environment() {
  const monthsData = [
    { month: "Enero", hazardousWaste: "0.25", kwHrCamion: "12.5" },
    { month: "Febrero", hazardousWaste: "0.22", kwHrCamion: "12.0" },
    { month: "Marzo", hazardousWaste: "0.24", kwHrCamion: "12.3" },
    { month: "Abril", hazardousWaste: "0.20", kwHrCamion: "11.8" },
    { month: "Mayo", hazardousWaste: "0.21", kwHrCamion: "12.1" },
    { month: "Junio", hazardousWaste: "0.18", kwHrCamion: "11.5" },
    { month: "Julio", hazardousWaste: "0.19", kwHrCamion: "11.7" },
    { month: "Agosto", hazardousWaste: "0.17", kwHrCamion: "11.2" },
  ];

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-logo">E</div>
        <div>
          <h1>ENVIRONMENT 2025</h1>
          <p>Medio Ambiente</p>
        </div>
      </div>

      {/* Cards */}
      <div className="cards">
        <div className="card">
          <div className="card-label">
            <span>YTD Hazardous Waste</span>
            <Recycle className="icon blue" />
          </div>
          <p className="card-value">0.21 kg/U</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>KW Hr por Camión</span>
            <Zap className="icon orange" />
          </div>
          <p className="card-value">11.9</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>Tendencia</span>
            <TrendingUp className="icon purple" />
          </div>
          <p className="card-value">↓ 16%</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>Mejora Mensual</span>
            <Leaf className="icon green" />
          </div>
          <p className="card-value">↓ 0.7%</p>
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
              <td>HAZARDOUS WASTE GENERATION (KG/U)</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.hazardousWaste}</td>
              ))}
            </tr>
            <tr>
              <td>KW HR POR CAMION</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.kwHrCamion}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Tarjetas de resumen */}
      <div className="quarter-cards">
        <div className="quarter-card">
          <p className="label">Q1</p>
          <p className="value">0.24 kg/U</p>
        </div>
        <div className="quarter-card">
          <p className="label">Q2</p>
          <p className="value">0.20 kg/U</p>
        </div>
        <div className="quarter-card">
          <p className="label">Q3</p>
          <p className="value">0.19 kg/U</p>
        </div>
        <div className="quarter-card">
          <p className="label">YTD</p>
          <p className="value">0.21 kg/U</p>
        </div>
      </div>
    </div>
  );
}