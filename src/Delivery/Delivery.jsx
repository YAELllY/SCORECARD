import React from "react";
import {
  TrendingUp,
  AlertCircle,
  BarChart3,
  CheckCircle,
  Package,
  Truck,
  Calendar,
  Percent
} from "lucide-react";
import "./Delivery.css";

export default function Delivery() {
  const monthsData = [
    { month: "Enero", wp: "92%", diasCts: "2.1", otdCts: "88%", otdRyder: "90%", otdPenske: "93%", unidadesFaltantes: "5", penetracion: "78%", confiabilidad: "95%" },
    { month: "Febrero", wp: "94%", diasCts: "1.8", otdCts: "90%", otdRyder: "88%", otdPenske: "92%", unidadesFaltantes: "4", penetracion: "80%", confiabilidad: "96%" },
    { month: "Marzo", wp: "93%", diasCts: "2.0", otdCts: "89%", otdRyder: "91%", otdPenske: "94%", unidadesFaltantes: "3", penetracion: "82%", confiabilidad: "94%" },
    { month: "Abril", wp: "95%", diasCts: "1.7", otdCts: "91%", otdRyder: "93%", otdPenske: "95%", unidadesFaltantes: "2", penetracion: "85%", confiabilidad: "97%" },
    { month: "Mayo", wp: "96%", diasCts: "1.5", otdCts: "93%", otdRyder: "94%", otdPenske: "96%", unidadesFaltantes: "1", penetracion: "87%", confiabilidad: "98%" },
    { month: "Junio", wp: "97%", diasCts: "1.3", otdCts: "94%", otdRyder: "95%", otdPenske: "97%", unidadesFaltantes: "2", penetracion: "89%", confiabilidad: "97%" },
    { month: "Julio", wp: "96%", diasCts: "1.6", otdCts: "92%", otdRyder: "93%", otdPenske: "95%", unidadesFaltantes: "3", penetracion: "86%", confiabilidad: "96%" },
    { month: "Agosto", wp: "98%", diasCts: "1.2", otdCts: "95%", otdRyder: "96%", otdPenske: "98%", unidadesFaltantes: "1", penetracion: "90%", confiabilidad: "99%" },
  ];

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-logo">D</div>
        <div>
          <h1>DELIVERY 2025</h1>
          <p>Entregas</p>
        </div>
      </div>

      {/* Cards */}
      <div className="cards">
        <div className="card">
          <div className="card-label">
            <span>YTD WP</span>
            <TrendingUp className="icon blue" />
          </div>
          <p className="card-value">95.4%</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>Días en CTS</span>
            <Calendar className="icon orange" />
          </div>
          <p className="card-value">1.7</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>OTD CTS</span>
            <Truck className="icon purple" />
          </div>
          <p className="card-value">91.8%</p>
        </div>

        <div className="card">
          <div className="card-label">
            <span>Unidades con Faltantes</span>
            <Package className="icon green" />
          </div>
          <p className="card-value">2.4</p>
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
              <td>WP</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.wp}</td>
              ))}
            </tr>
            <tr>
              <td>DIAS EN CTS</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.diasCts}</td>
              ))}
            </tr>
            <tr>
              <td>OTD CTS</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.otdCts}</td>
              ))}
            </tr>
            <tr>
              <td>OTD RYDER</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.otdRyder}</td>
              ))}
            </tr>
            <tr>
              <td>OTD PENSKE</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.otdPenske}</td>
              ))}
            </tr>
            <tr>
              <td>UNIDADES CON FALTANTES</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.unidadesFaltantes}</td>
              ))}
            </tr>
            <tr>
              <td>% PENETRACION</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.penetracion}</td>
              ))}
            </tr>
            <tr>
              <td>CONFIABILIDAD DE INVENTARIO</td>
              {monthsData.map((d, i) => (
                <td key={i}>{d.confiabilidad}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Tarjetas de resumen */}
      <div className="quarter-cards">
        <div className="quarter-card">
          <p className="label">Q1</p>
          <p className="value">90.7%</p>
        </div>
        <div className="quarter-card">
          <p className="label">Q2</p>
          <p className="value">94.0%</p>
        </div>
        <div className="quarter-card">
          <p className="label">Q3</p>
          <p className="value">93.8%</p>
        </div>
        <div className="quarter-card">
          <p className="label">YTD</p>
          <p className="value">93.5%</p>
        </div>
      </div>
    </div>
  );
}