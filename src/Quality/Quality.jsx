import React from "react";
import {
  TrendingUp,
  AlertCircle,
  BarChart3,
  CheckCircle,
} from "lucide-react";
import "./Quality.css";

export default function Quality() {
  const monthsData = [
    { month: "Enero", garantias: "85%", apaCts: "90%", apaTmp: "88%", directRunElectronicos: "92%", directRunMecanicos: "87%" },
    { month: "Febrero", garantias: "83%", apaCts: "89%", apaTmp: "86%", directRunElectronicos: "91%", directRunMecanicos: "85%" },
    { month: "Marzo", garantias: "87%", apaCts: "92%", apaTmp: "90%", directRunElectronicos: "94%", directRunMecanicos: "89%" },
    { month: "Abril", garantias: "86%", apaCts: "91%", apaTmp: "89%", directRunElectronicos: "93%", directRunMecanicos: "88%" },
    { month: "Mayo", garantias: "88%", apaCts: "93%", apaTmp: "91%", directRunElectronicos: "95%", directRunMecanicos: "90%" },
    { month: "Junio", garantias: "89%", apaCts: "94%", apaTmp: "92%", directRunElectronicos: "96%", directRunMecanicos: "91%" },
    { month: "Julio", garantias: "90%", apaCts: "95%", apaTmp: "93%", directRunElectronicos: "97%", directRunMecanicos: "92%" },
    { month: "Agosto", garantias: "91%", apaCts: "96%", apaTmp: "94%", directRunElectronicos: "98%", directRunMecanicos: "93%" },
  ];

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-logo">Q</div>
        <div>
          <h1>QUALITY 2025</h1>
          <p>Calidad</p>
        </div>
      </div>

      {/* Cards */}
      <div className="cards">
        <div className="card">
          <div className="card-label">
            <span>YTD Garantías</span>
            <TrendingUp className="icon blue" />
          </div>
          <p className="card-value">88.5%</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>APA CTS</span>
            <AlertCircle className="icon orange" />
          </div>
          <p className="card-value">92.8%</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>APA TMP</span>
            <BarChart3 className="icon purple" />
          </div>
          <p className="card-value">90.5%</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>Direct Run Electrónicos</span>
            <CheckCircle className="icon green" />
          </div>
          <p className="card-value">95.0%</p>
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
              <td>GARANTIAS</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.garantias}</td>
              ))}
            </tr>
            <tr>
              <td>APA CTS</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.apaCts}</td>
              ))}
            </tr>
            <tr>
              <td>APA TMP</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.apaTmp}</td>
              ))}
            </tr>
            <tr>
              <td>DIRECT RUN ELECTRONICOS</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.directRunElectronicos}</td>
              ))}
            </tr>
            <tr>
              <td>DIRECT RUN MECANICOS</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.directRunMecanicos}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Tarjetas de resumen */}
      <div className="quarter-cards">
        <div className="quarter-card">
          <p className="label">Q1</p>
          <p className="value">87.0%</p>
        </div>
        <div className="quarter-card">
          <p className="label">Q2</p>
          <p className="value">90.5%</p>
        </div>
        <div className="quarter-card">
          <p className="label">Q3</p>
          <p className="value">92.5%</p>
        </div>
        <div className="quarter-card">
          <p className="label">YTD</p>
          <p className="value">89.5%</p>
        </div>
      </div>
    </div>
  );
}