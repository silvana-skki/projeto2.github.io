import React from 'react';
import Header from './Header';
import Projects from './Projects';
import './App.css'; //  reaproveitar o CSS da Atividade 1 aqui

function App() {
  return (
    <div className="App">
      <Header />
      
      <main>
        <section id="sobre" className="secao">
          <h2>Sobre mim</h2>
          <p>Olá, eu sou a Antonia Silvana! Esta é a versão do meu portfólio migrada para React.</p>
        </section>

        {/* Componente da seção de projetos renderizado aqui */}
        <Projects />
      </main>

      <footer>
        <p>&copy; 2026 Antonia Silvana. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;