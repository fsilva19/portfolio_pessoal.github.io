import React from 'react';
import './index.css';
import projetos from './projetos.json';
import minhaImagem from './assets/minha_foto.png';
import { HeaderNavigationBase } from './components/application/app-navigation/header-navigation.tsx'; 
import contatos from './contatos.json';
import profissional from './profissional.json'
import academico from './academico.json'

/*PARA RODAR NO TERMINAL: npm run dev*/

const simpleItems = [
    { label: "Home", href: "#head" },
    { label: "Sobre mim", href: "#sobre-mim" },
    { label: "Experiência", href: "#profissional" },
    { label: "Acadêmico", href: "#academico" },
    { label: "Competências", href: "#competencias" },
    { label: "Portfólio", href: "#projects" },
    { label: "Contato", href: "#contato" },
];

var cor_azul = "rgb(31,76,87)";
var cor_vermelha = "rgb(220, 65, 76)";
var cor_verde = "rgb(37, 198, 94)"; 

function App() {
  return (
    <div id='corpo-todo' style={{ paddingTop: '64px', fontFamily: "'Inter', sans-serif", backgroundColor: '#f9f9f9', minHeight: '100vh', color: '#333', display:"grid"}}>
      <HeaderNavigationBase activeUrl="/" items={simpleItems} />

      {/* Cabeçalho navbar */}
      <header id='head' style={{ display:'flex',marginBottom: '40px', borderBottom: '2px solid #eee', paddingBottom: '20px', height:'500px', textAlign: 'center', alignItems:'center', justifyContent: 'center', backgroundColor:cor_azul}}>
        <div style={{display:'grid'}}>
          <h1 style={{ fontSize: '5rem', fontWeight:'600', margin: '0 0 10px 0', color: '#ffffff', textAlign: 'center', alignItems:'center', justifyContent: 'center'}}>Felipe Gabriel</h1>
          <p style={{width:'700px', fontWeight:'550' ,fontSize: '1.6rem', margin: 0, color: '#c9c8c8' , textAlign: 'center'}}>
            Engenheiro de Computação | Desenvolvimento Web & Análise de Dados
          </p>
        </div>
        <div style={{width:'24rem', paddingLeft:'20px'}}>
          <img src={minhaImagem} alt="" />
        </div>
      </header>



      {/* Seção Sobre mim */}
      <div id={'sobre-mim'} style={{display:'flex', width:'70%', maxwidth:'800px', alignItems:'center', justifyContent:'space-between', margin:'0 auto', paddingBottom:'30px'}}>
        <h1  className={'items-center justify-center font-bold'} style={{fontSize:'2rem', paddingLeft:'60px'}}>
          Sobre mim
        </h1>
        <p className={''} style={{lineHeight: '1.6', fontSize:'1.2rem', padding:'20px', textAlign:'justify', width:'70%', borderLeft:'1px solid rgba(0,0,0,0.2)'}}>
          <span className='destaque_nome'>Prazer, sou Felipe Gabriel.</span>
          <br/><br/>
          Atuo como <span className='destaque'>Analista de Projetos</span> em uma empresa de tecnologia focada no setor acadêmico e possuo bagagem anterior como <span className='destaque'>Analista de Sistemas</span>, com ênfase em <span className='destaque'>CRM</span> e <span className='destaque'>ERP TOTVS/RM</span> para gestão educacional. Essa vivência me deu uma profunda compreensão sobre requisitos de software, processos e gestão de negócios. 
          Hoje, direciono minha carreira para o <span className='destaque'>Desenvolvimento Web</span> e a <span className='destaque'>Análise de Dados</span>, aplicando Python, modelagem de dados e tecnologias web na solução de problemas reais.
          <br/><br/>
          🎯 <span className='destaque'>Foco atual:</span> Desenvolvimento Web (Front-end) & Data Analytics (Inteligência de Dados, Machine Learning e IA).
        </p>
      </div>


      {/* Seção da experiência profissional */}
      <section id='profissional' className='secao-profissional'>
        <div className='bloco-experiencia'>
          <h2 className={'items-center justify-center font-bold text-center'} style={{ color:'white', marginBottom: '20px', fontSize:'2rem' }}>Experiência Profissional</h2>
          <div style={{ display: 'grid', gap: '30px', gridAutoteRows: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
            {profissional.map((trabalho) => (
              <div key={trabalho.id} className='item-trabalho'>
                <h3 className='h3-empresa'>{trabalho.empresa}</h3>
                <h4 className='h4-periodo'>{trabalho.periodo}</h4>
                <div className='item-trabalho-texto'>
                  <h3 style={{maxWidth:'30%', fontSize:'1.2rem', fontWeight:'550' , color:'rgb(100, 100, 100)'}}>{trabalho.cargo}</h3>
                  <ul className='lista-funcoes' style={{maxWidth:'70%'}}>
                    {trabalho.funcoes.map((funcoes) => (
                      <li
                        key={funcoes}
                        
                      >
                        {funcoes}
                      </li>
                    )
                  )}
                  </ul>
                </div>
              </div>
            )
            )}
          </div>
        </div>
      </section>

      {/* Seção Acadêmico */}
      <section id='academico' className='secao-academico'>
            <div className='bloco-academico'>
              <h2 className={'items-center justify-center font-bold text-center'} style={{ color:'white', marginBottom: '20px', fontSize:'2rem' }}>Histórico Acadêmico</h2>
              <div style={{display: 'grid', gap: '30px', gridAutoRows: 'repeat(auto-fit, minmax(300px, 1fr))'}}>
                {academico.map((curso) => 
                <div key={curso.id} className='item-curso'>
                  <h3 className='h3-instituicao'>{curso.instituicao}</h3>
                  <h4 className='h4-curso-periodo'>{curso.periodo}</h4>
                  <h3 className='h3-nome-curso' style={{maxWidth:'30%', fontSize:'1.2rem', fontWeight:'550'}}>{curso.curso}</h3>
                </div>
                )}
              </div>

            </div>
      </section>

      {/* Seção Competências */}
      <section id='academico' style={{display:'grid', width:'100%'}}>

      </section>

      {/* Seção de Projetos */}
      <main id='projects' style={{ display:'grid', width:'70%', maxwidth:'800px', alignItems:'center', justifyContent:'center', margin:'0 auto', marginTop:'50px'}}>
        <h2 className={'items-center justify-center font-bold text-center'} style={{ marginBottom: '20px', fontSize:'2rem' }}>Projetos em Destaque</h2>
        
        <div style={{ display: 'grid', gap: '30px', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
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
              <h3 style={{ margin: '0 0 12px 0', color: cor_azul }}>{projeto.titulo}</h3>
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
                  style={{ color: cor_verde, textDecoration: 'none', fontWeight: 'bold', fontSize: '0.9rem' }}
                >
                  Ver Código no GitHub →
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>

    {/* Seção de contato */}

    <div id='contato' style={{display:'grid', backgroundColor:cor_azul, height:'500px', width:'100%'}}>
      <div className='contatos'>
        <div className='contato-titulo'>
          <h2>Meus Contatos</h2>
          <p className="contato-subtitulo">
          Sinta-se à vontade para me mandar uma mensagem ou acompanhar meu trabalho!
          </p>
        </div>
        
        <div className='contato-corpo'>
          <ul className='lista-contato'>
            {contatos.map((item) => (
              <li key={item.id}>
                <a 
                  href={item.url}
                  target='_blank'
                  className='item-contato'
                >
                  <div className='container-icone'>
                    <img src={item.icone} alt="" className='icone-social'/>
                  </div>
                  <div className="info-contato">
                    <span className="nome-rede">{item['rede-social']}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
        
      </div>
      
      </div>
      <footer className='contato-rodape'>
        <p> &copy; 2026. Felipe Gabriel. Todos os direitos reservados.</p>
      </footer>
    </div> /*fim da div do corpo todo */
  ); {/*fim do return */}
}

export default App;