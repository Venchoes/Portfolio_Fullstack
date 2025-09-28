import calc from '../../assets/calc.png';
import task from '../../assets/task.png';
import ticket from '../../assets/ticket.png';

function Portfolio()
{
    return (
        <div className="flex flex-col items-center gap-4">
            <div className="flex flex-col md:flex-row justify-center items-center gap-4">
                <div className="w-64 h-80 bg-purple-400 rounded-md shadow-lg p-2 flex flex-col gap-2">
                <img src={calc} alt="Project screenshot" className="w-full h-48 object-cover rounded-sm"/>
                <h3 className="text-lg font-bold text-center text-white">Calculadora de Idade</h3>
                <p className="text-xs text-black flex-grow">Calculadora de idade, que recebe uma data e calcula quantos anos, meses e dias a pessoa tem.</p>
                <a href="https://github.com/Venchoes/Atv_Av1.1_FullStack/releases/tag/v1.0.1" target="_blank" rel="noopener noreferrer" className="p-1 text-xs rounded-sm bg-purple-900 hover:bg-gray-600 text-white text-center">Ver Projeto</a>
                </div>
                <div className="w-64 h-80 bg-purple-400 rounded-md shadow-lg p-2 flex flex-col gap-2">
                <img src={task} alt="Project screenshot" className="w-full h-48 object-cover rounded-sm"/>
                <h3 className="text-lg font-bold text-center text-white">Gerenciador de Tarefas</h3>
                <p className="text-xs text-black flex-grow text-center">Gerenciador de tarefas (tasks), que permite criar, editar e excluir tarefas.</p>
                    <p className="p-1 text-xs rounded-sm text-center">Projeto em andamento</p>
                </div>
                <div className="w-64 h-80 bg-purple-400 rounded-md shadow-lg p-2 flex flex-col gap-2">
                <img src={ticket} alt="Project screenshot" className="w-full h-48 object-cover rounded-sm"/>
                <h3 className="text-lg font-bold text-center text-white">Sistema de Tickets</h3>
                <p className="text-xs text-black flex-grow">Sistema de gerenciamento de tickets, que permite gerar tickets de forma eficiente.</p>
                <a href="https://github.com/Venchoes/Atv_Av1.0_FullStack/releases/tag/v1.0.1" target="_blank" rel="noopener noreferrer" className="p-1 text-xs rounded-sm bg-purple-900 hover:bg-gray-600 text-white text-center">Ver Projeto</a>
                </div>
            </div>
            <div className="w-64 h-auto bg-purple-400 rounded-md shadow-lg p-4 flex flex-col gap-2">
                            <h3 className="text-lg font-bold text-center text-black">Meu GitHub</h3>
                            <a href="https://github.com/Venchoes" target="_blank" rel="noopener noreferrer" className="p-1 text-xs rounded-sm bg-purple-900 hover:bg-gray-600 text-white text-center">GitHub</a>
                        </div>    </div>
        );
}

export default Portfolio;