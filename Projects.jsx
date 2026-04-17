import React from 'react';

function Projects() {
  // Array de objetos com os projetos
  const projetosData = [
    { id: 1, titulo: "Página de Captura", descricao: "Uma landing page responsiva feita com HTML e CSS." },
    { id: 2, titulo: "Calculadora Web", descricao: "Calculadora funcional construída utilizando JavaScript puro." },
    { id: 3, titulo: "App React de Tarefas", descricao: "Lista de tarefas gerenciada com estados no React." }
  ];

  return (
    <section id="projetos" className="secao">
      <h2>Meus Projetos</h2>
      <div className="grid-projetos">
        {/* Mapeando o array para renderizar dinamicamente */}
        {projetosData.map((projeto) => (
          <div key={projeto.id} className="card-projeto">
            <h3>{projeto.titulo}</h3>
            <p>{projeto.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;