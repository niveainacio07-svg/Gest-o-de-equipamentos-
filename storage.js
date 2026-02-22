// ===== DADOS INICIAIS (SIMULANDO UM BANCO DE DADOS) =====
let equipamentos = JSON.parse(localStorage.getItem('equipamentos')) || [];
let transferencias = JSON.parse(localStorage.getItem('transferencias')) || [];
let manutencoes = JSON.parse(localStorage.getItem('manutencoes')) || [];

// Funções para manipulação de dados
function salvarEquipamentos() {
    localStorage.setItem('equipamentos', JSON.stringify(equipamentos));
}

function salvarTransferencias() {
    localStorage.setItem('transferencias', JSON.stringify(transferencias));
}

function salvarManutencoes() {
    localStorage.setItem('manutencoes', JSON.stringify(manutencoes));
}

// Migrar dados antigos de empréstimos para transferências (se existirem)
function migrarEmprestimos() {
    const emprestimosAntigos = JSON.parse(localStorage.getItem('emprestimos')) || [];
    
    if (emprestimosAntigos.length > 0 && transferencias.length === 0) {
        emprestimosAntigos.forEach(emprestimo => {
            transferencias.push({
                id: emprestimo.id,
                equipamentoId: emprestimo.equipamentoId,
                tipo: 'Empréstimo',
                responsavel: emprestimo.responsavel,
                destino: emprestimo.departamento,
                departamento: emprestimo.departamento,
                dataSaida: emprestimo.dataRetirada,
                dataPrevisao: emprestimo.dataPrevisao,
                dataRetorno: emprestimo.dataDevolucao,
                estadoRetorno: emprestimo.estadoDevolucao,
                finalidade: 'Migrado do sistema de empréstimos',
                observacoes: emprestimo.observacoes,
                observacoesRetorno: emprestimo.observacoesDevolucao,
                status: emprestimo.status
            });
        });
        
        salvarTransferencias();
        // Remover dados antigos após migração
        localStorage.removeItem('emprestimos');
    }
}

// Executar migração ao carregar
migrarEmprestimos();