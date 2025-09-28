import Portfolio from "~/components/portfolio";

export default function Home() 
{
  return (
    <>
      <div className="w-screen min-h-screen bg-gradient-to-r from-violet-800 to-red-900 flex flex-col items-center pt-8">
        <h1 className = "text-3xl font-bold text-center mb-8">
        Felipe Almeida
        </h1>
        <div className="mb-8 text-center text-lg text-gray-300">
          <p>
            Estudante de engenharia de computação na Universidade Senai Cimatec.
          </p>
          <p>
            Possui grande admiração por desenvolvimento full stack e análise de
            dados, buscando sempre evoluir e aprender mais.
          </p>
        </div>
        <h2 className="text-2xl font-bold text-black text-center mb-8">
          Meus Projetos
        </h2>
        <Portfolio />
      </div>
    </>
  );
}
