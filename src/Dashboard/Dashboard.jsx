import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const [animatedData, setAnimatedData] = useState([]);
  const [currentDataIndex, setCurrentDataIndex] = useState(0);

  // Datos de ejemplo para los gráficos
  const performanceData = [
    { name: "Security", value: 75 },
    { name: "Quality", value: 85 },
    { name: "Delivery", value: 80 },
    { name: "Cost", value: 70 },
    { name: "Morale", value: 90 },
    { name: "Environment", value: 88 }
  ];

  const monthlyData = [
    { month: "Ene", security: 70, quality: 80, delivery: 75 },
    { month: "Feb", security: 72, quality: 82, delivery: 77 },
    { month: "Mar", security: 75, quality: 85, delivery: 80 },
    { month: "Abr", security: 77, quality: 87, delivery: 82 },
    { month: "May", security: 78, quality: 88, delivery: 85 },
    { month: "Jun", security: 80, quality: 89, delivery: 87 },
    { month: "Jul", security: 82, quality: 90, delivery: 88 },
    { month: "Ago", security: 75, quality: 87, delivery: 85 }
  ];

  const radarData = [
    { subject: "Security", A: 75, fullMark: 100 },
    { subject: "Quality", A: 85, fullMark: 100 },
    { subject: "Delivery", A: 80, fullMark: 100 },
    { subject: "Cost", A: 70, fullMark: 100 },
    { subject: "Morale", A: 90, fullMark: 100 },
    { subject: "Environment", A: 88, fullMark: 100 }
  ];

  const COLORS = ["#4f4fff", "#60a5fa", "#34d399", "#fbbf24", "#f87171", "#a78bfa"];

  const sections = [
    { name: "Security", path: "/security", color: "#4f4fff" },
    { name: "Quality", path: "/quality", color: "#60a5fa" },
    { name: "Delivery", path: "/delivery", color: "#34d399" },
    { name: "Cost", path: "/cost", color: "#fbbf24" },
    { name: "Morale", path: "/morale", color: "#f87171" },
    { name: "Environment", path: "/environment", color: "#a78bfa" }
  ];

  const handleSectionClick = (path) => {
    navigate(path);
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  // Efecto para animación de datos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDataIndex(prev => (prev + 1) % 3); // Rotar entre 3 conjuntos de datos
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Actualizar datos animados
  useEffect(() => {
    const newData = performanceData.map(item => ({
      ...item,
      animatedValue: Math.min(item.value, currentDataIndex * 30 + 20)
    }));
    setAnimatedData(newData);
  }, [currentDataIndex]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>SCORECARD DASHBOARD</h1>
        <p>Visión general de todas las métricas</p>
        <button className="home-button" onClick={handleHomeClick}>Home</button>
      </div>

      <div className="dashboard-content">
        {/* Fila 1: Gráfico de barras y Gráfico de línea */}
        <div className="charts-row">
          <div className="chart-wrapper">
            <div className="chart-container">
              <h3>Rendimiento por Categoría</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={animatedData.length > 0 ? animatedData : performanceData} barSize={25}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="name" stroke="#cbd5e1" />
                  <YAxis stroke="#cbd5e1" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Bar
                    dataKey="value"
                    name="Porcentaje"
                    animationDuration={1500}
                    animationBegin={300}
                    radius={[4, 4, 0, 0]} // Bordes redondeados arriba
                  >
                    {performanceData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        fillOpacity={0.8}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-wrapper">
            <div className="chart-container">
              <h3>Tendencia General</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="month" stroke="#cbd5e1" />
                  <YAxis stroke="#cbd5e1" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="security"
                    name="Security"
                    stroke="#4f4fff"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="quality"
                    name="Quality"
                    stroke="#60a5fa"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Fila 2: Gráfico circular y Gráfico de radar */}
        <div className="charts-row">
          <div className="chart-wrapper">
            <div className="chart-container">
              <h3>Distribución de Recursos</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={performanceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    animationBegin={0}
                    animationDuration={1000}
                  >
                    {performanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                    formatter={(value) => [`${value}%`, 'Valor']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-wrapper">
            <div className="chart-container">
              <h3>Mapa Radar de KPIs</h3>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#475569"/>
                  <PolarAngleAxis dataKey="subject" stroke="#cbd5e1" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" />
                  <Radar
                    name="Performance"
                    dataKey="A"
                    stroke="#60a5fa"
                    fill="#60a5fa"
                    fillOpacity={0.3}
                    animationDuration={1000}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Fila 3: Gráfico de área y Gráfico adicional */}
        <div className="charts-row">
          <div className="chart-wrapper">
            <div className="chart-container">
              <h3>Evolución Mensual</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="month" stroke="#cbd5e1" />
                  <YAxis stroke="#cbd5e1" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="security"
                    name="Security"
                    stroke="#4f4fff"
                    fill="url(#securityGradient)"
                    strokeWidth={2}
                    animationDuration={1500}
                  />
                  <Area
                    type="monotone"
                    dataKey="quality"
                    name="Quality"
                    stroke="#60a5fa"
                    fill="url(#qualityGradient)"
                    strokeWidth={2}
                    animationDuration={1500}
                  />
                  <Area
                    type="monotone"
                    dataKey="delivery"
                    name="Delivery"
                    stroke="#34d399"
                    fill="url(#deliveryGradient)"
                    strokeWidth={2}
                    animationDuration={1500}
                  />
                  <defs>
                    <linearGradient id="securityGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f4fff" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#4f4fff" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="qualityGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#60a5fa" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="deliveryGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#34d399" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#34d399" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-wrapper">
            <div className="chart-container">
              <h3>Comparativa de Secciones</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={performanceData} barSize={20}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="name" stroke="#cbd5e1" />
                  <YAxis stroke="#cbd5e1" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Bar
                    dataKey="value"
                    name="Porcentaje"
                    animationDuration={1500}
                    animationBegin={0}
                    radius={[4, 4, 0, 0]} // Bordes redondeados arriba
                  >
                    {performanceData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        fillOpacity={0.8}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* KPIs en cards */}
        <div className="kpi-section">
          <div className="kpi-container">
            <h3>KPIs Clave</h3>
            <div className="kpi-grid">
              {performanceData.map((item, index) => (
                <div key={index} className="kpi-card" style={{ borderColor: COLORS[index % COLORS.length] }}>
                  <div className="kpi-header">
                    <div className="kpi-value">{item.value}%</div>
                    <div className="kpi-label">{item.name}</div>
                  </div>
                  <div className="ticker-container-centered">
                    <div className="ticker-text">
                      {item.name} - Actualización de métricas: Excelente desempeño en {item.name.toLowerCase()}, manteniendo estándares de calidad y seguridad.
                      {item.name} - Información actualizada en tiempo real, monitoreo constante de indicadores clave.
                      {item.name} - Cumplimiento de objetivos, iniciativas para mejora continua en {item.name.toLowerCase()}.
                      {item.name} - Reporte mensual: Tendencia positiva sostenida, plan de acción para optimización de procesos.
                      {item.name} - KPI actualizado, resultados por encima del promedio, compromiso con la excelencia operativa.
                    </div>
                  </div>
                  <div className="kpi-bar">
                    <div
                      className="kpi-progress"
                      style={{
                        width: `${item.value}%`,
                        backgroundColor: COLORS[index % COLORS.length],
                        transition: 'width 1.5s ease-out'
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Botones de acceso rápido */}
        <div className="quick-access">
          <h3>Acceso Directo a Secciones</h3>
          <div className="quick-access-grid">
            {sections.map((section, index) => (
              <button
                key={index}
                className="quick-access-btn"
                style={{ backgroundColor: `${section.color}20`, borderColor: section.color }}
                onClick={() => handleSectionClick(section.path)}
              >
                <span className="btn-text">{section.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}