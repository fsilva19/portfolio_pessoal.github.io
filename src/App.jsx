import React from 'react';
import './index.css';
import projetos from './projetos.json';
import { HeaderNavigationBase } from './components/application/app-navigation/header-navigation.tsx'; 

/*PARA RODAR NO TERMINAL: npm run dev*/

const simpleItems = [
    { label: "Home", href: "/" },
    { label: "Sobre mim", href: "/dashboard" },
    { label: "Experiência", href: "/projects" },
    { label: "Portfólio", href: "/tasks" },
    { label: "Contato", href: "/reporting" },
];

function App() {
  return (
    <div style={{ paddingTop: '64px', fontFamily: "'Inter', sans-serif", backgroundColor: '#f9f9f9', minHeight: '100vh', color: '#333', }}>
      <HeaderNavigationBase activeUrl="/" items={simpleItems} />

      {/* Cabeçalho Profissional */}
      <header style={{ display:'grid',marginBottom: '40px', borderBottom: '2px solid #eee', paddingBottom: '20px', height:'500px', textAlign: 'center', alignItems:'center', justifyContent: 'center', backgroundColor:'#425575'}}>
        <h1 style={{ fontSize: '5rem', margin: '0 0 10px 0', color: '#ffffff', textAlign: 'center', alignItems:'center', justifyContent: 'center'}}>Felipe Gabriel</h1>
        <p style={{ fontSize: '1.6rem', margin: 0, color: '#c9c8c8' , textAlign: 'center'}}>
          Desenvolvedor de Software | Foco em Sistemas Distribuídos & Análise de Dados
        </p>
        
      </header>

      {/* Seção de Projetos */}
      <main>
        <h2 style={{ marginBottom: '20px' }}>Projetos em Destaque</h2>
        
        <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          {projetos.map((projeto) => (
            <div 
              key={projeto.id} 
              style={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e1e4e6', 
                padding: '24px', 
                borderRadius: '12px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
              }}
            >
              <h3 style={{ margin: '0 0 12px 0', color: '#0070f3' }}>{projeto.titulo}</h3>
              <p style={{ color: '#555', lineHeight: '1.5', fontSize: '0.95rem' }}>{projeto.descricao}</p>
              
              {/* Tags das Tecnologias */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' }}>
                {projeto.tags.map(tag => (
                  <span 
                    key={tag} 
                    style={{ 
                      background: '#f0f0f0', 
                      padding: '4px 10px', 
                      borderRadius: '6px', 
                      fontSize: '0.8rem',
                      fontWeight: '500'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <div style={{ marginTop: '20px' }}>
                <a 
                  href={projeto.github} 
                  target="_blank" 
                  rel="noreferrer"
                  style={{ color: '#0070f3', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.9rem' }}
                >
                  Ver Código no GitHub →
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>
    {/* Seção de testes */}

    <div><h1>Seção de testes</h1></div>
    </div>
  );
}

export default App;