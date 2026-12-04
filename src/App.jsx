import React from 'react';
import './index.css';
import projetos from './projetos.json';
import minhaImagem from './assets/minha_foto.png';
import { HeaderNavigationBase } from './components/application/app-navigation/header-navigation.tsx';
import contatos from './contatos.json';
import profissional from './profissional.json';
import academico from './academico.json';

/* PARA RODAR NO TERMINAL: npm run dev 
para subir atualização no build: npm run build 
dps sobre no github
*/

const simpleItems = [
  { label: "Home", href: "#head" },
  { label: "Sobre mim", href: "#sobre-mim" },
  { label: "Experiência", href: "#profissional" },
  { label: "Acadêmico", href: "#academico" },
  { label: "Competências", href: "#competencias" },
  { label: "Portfólio", href: "#projects" },
  { label: "Contato", href: "#contato" },
];

const cor_azul = "rgb(31,76,87)";
const cor_verde = "rgb(37, 198, 94)";

function App() {
  return (
    <div
      id="corpo-todo"
      style={{ fontFamily: "'Inter', sans-serif" }}
      className="pt-16 bg-[#f9f9f9] min-h-screen text-[#333] flex flex-col w-full overflow-x-hidden"
    >
      <HeaderNavigationBase activeUrl="/" items={simpleItems} />

      {/* Cabeçalho / Hero */}
      <header
        id="head"
        style={{ backgroundColor: cor_azul }}
        className="flex flex-col md:flex-row items-center justify-center min-h-125 px-5 py-12 mb-10 border-b-2 border-[#eee] text-center md:text-left gap-8"
      >
        <div className="flex flex-col max-w-175 w-full">
          <h1 className="text-4xl md:text-6xl font-semibold text-white mb-3">
            Felipe Gabriel
          </h1>
          <p className="text-lg md:text-2xl font-medium text-[#c9c8c8] m-0">
            Profissional de Computação | Desenvolvimento Web & Análise de Dados
          </p>
        </div>

        <div className="w-56 sm:w-64 md:w-80 shrink-0 flex justify-center">
          <img
            src={minhaImagem}
            alt="Foto de Felipe Gabriel"
            className="w-full h-auto rounded-full shadow-lg"
          />
        </div>
      </header>

      {/* Seção Sobre mim */}
      <section
        id="sobre-mim"
        className="flex flex-col md:flex-row w-full max-w-4xl items-center md:items-center justify-between mx-auto px-6 py-8 gap-6"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-center md:text-left md:w-1/3">
          Sobre mim
        </h2>

        <p className="text-base md:text-lg leading-relaxed p-5 text-justify w-full md:w-2/3 border-t md:border-t-0 md:border-l border-black/20">
          <span className="destaque_nome font-semibold">Prazer, sou Felipe Gabriel.</span>
          <br /><br />
          Atuo como <span className="destaque font-semibold">Analista de Projetos</span> em uma empresa de tecnologia focada no setor acadêmico e possuo bagagem anterior como <span className="destaque font-semibold">Analista de Sistemas</span>, com ênfase em <span className="destaque font-semibold">CRM</span> e <span className="destaque font-semibold">ERP TOTVS/RM</span> para gestão educacional. Essa vivência me deu uma profunda compreensão sobre requisitos de software, processos e gestão de negócios.
          Hoje, direciono minha carreira para o <span className="destaque font-semibold">Desenvolvimento Web</span> e a <span className="destaque font-semibold">Análise de Dados</span>, aplicando Python, modelagem de dados e tecnologias web na solução de problemas reais.
          <br /><br />
          🎯 <span className="destaque font-semibold">Foco atual:</span> Desenvolvimento Web (Front-end) & Data Analytics (Inteligência de Dados, Machine Learning e IA).
        </p>
      </section>

      {/* Seção Experiência Profissional */}
      <section id="profissional" className="secao-profissional w-full py-12 px-4 md:px-8">
        <div className="bloco-experiencia max-w-4xl mx-auto">
          <h2 className="font-bold text-center text-white mb-8 text-4xl md:text-4xl">
            Experiência Profissional
          </h2>

          <div className="grid grid-cols-1 gap-6">
            {profissional.map((trabalho) => (
              <div
                key={trabalho.id}
                className="item-trabalho bg-white p-4 rounded-xl shadow-sm"
              >
                <h3 className="h3-empresa text-xl font-bold text-gray-900">
                  {trabalho.empresa}
                </h3>
                <h4 className="h4-periodo text-sm font-medium text-gray-500 mb-4">
                  {trabalho.periodo}
                </h4>
                <div className="item-trabalho-texto flex flex-col md:flex-row gap-3 md:gap-6">
                  <h3 className="w-full md:w-1/3 text-lg font-semibold text-[#646464]">
                    {trabalho.cargo}
                  </h3>
                  <ul className="lista-funcoes w-full md:w-2/3 list-disc pl-5 space-y-2 text-gray-700 text-sm md:text-base">
                    {trabalho.funcoes.map((funcao, index) => (
                      <li key={`${trabalho.id}-${index}`}>{funcao}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção Acadêmico */}
      <section id="academico" className="secao-academico w-full py-12 px-4 md:px-8">
        <div className="bloco-academico max-w-4xl mx-auto">
          <h2 className="font-bold text-center text-black mb-8 text-4xl md:text-4xl">
            Histórico Acadêmico
          </h2>

          <div className="grid grid-cols-1 gap-6">
            {academico.map((curso) => (
              <div
                key={curso.id}
                className="item-curso bg-white p-6 rounded-xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-2"
              >
                <div>
                  <div className="flex-col sm:flex-row items-start sm:items-center gap-3 pb-5 ">
                    <img src={curso.icone} alt="" className="bg-white p-2 rounded-lg w-15 h-12 flex items-center justify-center shrink-0" />
                    <h3 className="h3-instituicao pt-4.5 text-lg md:text-xl font-bold text-gray-900">
                      {curso.instituicao}
                    </h3>
                  </div>

                  <h4 className="h4-curso-periodo text-sm text-gray-500">
                    {curso.periodo}
                  </h4>
                </div>
                <h3 className="h3-nome-curso w-full md:w-1/3 text-base md:text-lg font-semibold text-gray-700 md:text-right">
                  {curso.curso}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção Competências */}
      <section id="competencias" className="bloco-competencias">
        {/* Adicione os itens de competências aqui */}
        <div className="w-full max-w-4xl mx-auto px-6 py-8">
          <h2 className="font-bold text-center mb-8 text-4xl md:text-4xl">
            Competencias em Destaque
          </h2>
        </div>
      </section>

      {/* Seção de Projetos */}
      <section className='bloco-projetos'>
        <main
          id="projects"
          className="w-full max-w-4xl mx-auto px-6 mt-8 mb-16"
        >
          <h2 className="font-bold text-center mb-8 text-4xl md:text-4xl">
            Projetos em Destaque
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projetos.map((projeto) => (
              <div
                key={projeto.id}
                className="bg-white border border-[#e1e4e6] p-6 rounded-xl shadow-xs flex flex-col justify-between"
              >
                <div>
                  <h3
                    style={{ color: cor_azul }}
                    className="text-xl font-bold mb-3"
                  >
                    {projeto.titulo}
                  </h3>
                  <p className="text-[#555] leading-relaxed text-sm md:text-base">
                    {projeto.descricao}
                  </p>

                  {/* Tags das Tecnologias */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {projeto.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#f0f0f0] px-2.5 py-1 rounded-md text-xs font-medium text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href={projeto.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: cor_verde }}
                    className="no-underline font-bold text-sm hover:underline"
                  >
                    Ver Código no GitHub →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </main>
      </section>

      {/* Seção de Contato */}
      <div
        id="contato"
        style={{ backgroundColor: cor_azul }}
        className="flex flex-col justify-center items-center min-h-100 w-full px-6 py-12 text-white mt-auto"
      >
        <div className="contatos">
          <div className="contato-titulo">
            <h2 className="text-2xl md:text-3xl lg:text-3xl font-bold mb-2">Meus Contatos</h2>
            <p className="text-gray-200 text-base md:text-xl lg:text-2xl leading-relaxed">
              Sinta-se à vontade para me mandar uma mensagem ou acompanhar meu trabalho!
            </p>
          </div>

          <div className="contato-corpo">
            <ul className="lista-contato flex flex-wrap justify-center gap-6">
              {contatos.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="item-contato flex items-center gap-3 bg-white/10 hover:bg-white/20 transition px-5 py-3 rounded-xl"
                  >
                    <div className="container-icone w-6 h-6 flex items-center justify-center">
                      <img src={item.icone} alt="" className="icone-social w-full h-full object-contain" />
                    </div>
                    <div className="info-contato">
                      <span className="nome-rede font-medium">{item['rede-social']}</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <footer className="contato-rodape bg-gray-900 text-gray-400 text-center py-4 text-sm">
        <p>&copy; 2026. Felipe Gabriel. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;