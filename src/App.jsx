import React from 'react';
import './App.css';

export default function App(){
  return (
    <div className="app">
      <header className="hero">
        <div className="hero-content">
          <h1>Tienda de Repuesto de Autos: Narzullayev Abdurrahman</h1>
          <p className="subtitle">Bienvenido — piezas y repuestos confiables para tu vehículo.</p>
        </div>
      </header>

      <main className="container">
        <section className="card">
          <h2>Nuestra misión</h2>
          <p>
            Entregar repuestos de calidad, servicio honesto y asesoría técnica para que tu vehículo funcione como debe.
          </p>

          <div className="features">
            <div className="feature">
              <h3>Calidad</h3>
              <p>Repuestos originales y equivalentes certificados.</p>
            </div>
            <div className="feature">
              <h3>Disponibilidad</h3>
              <p>Catálogo actualizado con existencias.</p>
            </div>
            <div className="feature">
              <h3>Soporte</h3>
              <p>Asesoría técnica y recomendaciones personalizadas.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">© {new Date().getFullYear()} Tienda de Repuesto de Autos</footer>
    </div>
  );
}
