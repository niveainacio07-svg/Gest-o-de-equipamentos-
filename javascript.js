// ===== ELEMENTOS DA INTERFACE =====
const pages = document.querySelectorAll('.page');  
const navLinks = document.querySelectorAll('.nav-link');
const modalEquipamento = document.getElementById('modal-equipamento');
const modalTransferencia = document.getElementById('modal-transferencia');
const modalManutencao = document.getElementById('modal-manutencao');
const modalDevolucao = document.getElementById('modal-devolucao');
const formEquipamento = document.getElementById('form-equipamento');
const formTransferencia = document.getElementById('form-transferencia');
const formManutencao = document.getElementById('form-manutencao');
const formDevolucao = document.getElementById('form-devolucao');

// ===== NAVEGAÇÃO ENTRE PÁGINAS =====
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.getAttribute('data-page');
        
        // Atualiza a navegação
        navLinks.forEach(navLink => navLink.classList.remove('active'));
        link.classList.add('active');
        
        // Mostra a página correspondente
        pages.forEach(page => page.classList.remove('active'));
        document.getElementById(pageId).classList.add('active');
        
        // Atualiza os dados se necessário
        if (pageId === 'dashboard') {
            atualizarDashboard();
        } else if (pageId === 'equipamentos') {
            carregarEquipamentos();
        } else if (pageId === 'transferencias') {
            carregarTransferencias();
        } else if (pageId === 'manutencoes') {
            carregarManutencoes();
        } else if (pageId === 'relatorios') {
            // Nada a carregar inicialmente para relatórios
        }
    });
});

// ===== MODAL DE EQUIPAMENTO =====
document.getElementById('btn-novo-equipamento').addEventListener('click', () => {
    abrirModalEquipamento();
});

document.querySelectorAll('#modal-equipamento .close, #btn-cancelar-equipamento').forEach(btn => {
    btn.addEventListener('click', () => {
        modalEquipamento.classList.remove('active');
    });
});

formEquipamento.addEventListener('submit', (e) => {
    e.preventDefault();
    salvarEquipamento();
});

// ===== MODAL DE TRANSFERÊNCIA =====
document.getElementById('btn-nova-transferencia').addEventListener('click', () => {
    abrirModalTransferencia();
});

document.querySelectorAll('#modal-transferencia .close, #btn-cancelar-transferencia').forEach(btn => {
    btn.addEventListener('click', () => {
        modalTransferencia.classList.remove('active');
    });
});

formTransferencia.addEventListener('submit', (e) => {
    e.preventDefault();
    salvarTransferencia();
});

// ===== MODAL DE MANUTENÇÃO =====
document.getElementById('btn-nova-manutencao').addEventListener('click', () => {
    abrirModalManutencao();
});

document.querySelectorAll('#modal-manutencao .close, #btn-cancelar-manutencao').forEach(btn => {
    btn.addEventListener('click', () => {
        modalManutencao.classList.remove('active');
    });
});

formManutencao.addEventListener('submit', (e) => {
    e.preventDefault();
    salvarManutencao();
});

// ===== MODAL DE DEVOLUÇÃO =====
document.querySelectorAll('#modal-devolucao .close, #btn-cancelar-devolucao').forEach(btn => {
    btn.addEventListener('click', () => {
        modalDevolucao.classList.remove('active');
    });
});

formDevolucao.addEventListener('submit', (e) => {
    e.preventDefault();
    registrarRetorno();
});

// ===== RELATÓRIOS =====
document.querySelectorAll('.relatorio-opcao button').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const relatorio = e.target.closest('.relatorio-opcao').getAttribute('data-relatorio');
        gerarRelatorio(relatorio);
    });
});

document.querySelectorAll('.relatorio-opcao').forEach(opcao => {
    opcao.addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') {
            const relatorio = opcao.getAttribute('data-relatorio');
            gerarRelatorio(relatorio);
        }
    });
});

document.getElementById('btn-imprimir-relatorio').addEventListener('click', () => {
    imprimirRelatorio();
});

// ===== CONTROLE DE TIPO DE TRANSFERÊNCIA =====
document.getElementById('transferencia-tipo').addEventListener('change', (e) => {
    const tipo = e.target.value;
    const previsaoGroup = document.getElementById('previsao-group');
    const previsaoInput = document.getElementById('transferencia-data-previsao');
    
    if (tipo === 'Empréstimo') {
        previsaoGroup.style.display = 'block';
        previsaoInput.required = true;
    } else {
        previsaoGroup.style.display = 'block';
        previsaoInput.required = false;
    }
});

// ===== FUNÇÕES PARA EQUIPAMENTOS =====
function abrirModalEquipamento(equipamento = null) {
    const titulo = document.getElementById('modal-equipamento-titulo');
    
    if (equipamento) {
        titulo.textContent = 'Editar Equipamento';
        document.getElementById('equipamento-id').value = equipamento.id;
        document.getElementById('equipamento-codigo').value = equipamento.codigo;
        document.getElementById('equipamento-categoria').value = equipamento.categoria;
        document.getElementById('equipamento-nome').value = equipamento.nome;
        document.getElementById('equipamento-numero-serie').value = equipamento.numeroSerie || '';
        document.getElementById('equipamento-estado').value = equipamento.estado || 'Bom';
        document.getElementById('equipamento-localizacao').value = equipamento.localizacao || '';
        document.getElementById('equipamento-status').value = equipamento.status;
        document.getElementById('equipamento-observacoes').value = equipamento.observacoes || '';
    } else {
        titulo.textContent = 'Novo Equipamento';
        formEquipamento.reset();
        document.getElementById('equipamento-id').value = '';
        document.getElementById('equipamento-codigo').value = 'EQ' + Math.floor(1000 + Math.random() * 9000);
        document.getElementById('equipamento-estado').value = 'Bom';
        document.getElementById('equipamento-status').value = 'Disponível';
    }
    
    modalEquipamento.classList.add('active');
}

function salvarEquipamento() {
    const id = document.getElementById('equipamento-id').value;
    const codigo = document.getElementById('equipamento-codigo').value;
    const categoria = document.getElementById('equipamento-categoria').value;
    const nome = document.getElementById('equipamento-nome').value;
    const numeroSerie = document.getElementById('equipamento-numero-serie').value;
    const estado = document.getElementById('equipamento-estado').value;
    const localizacao = document.getElementById('equipamento-localizacao').value;
    const status = document.getElementById('equipamento-status').value;
    const observacoes = document.getElementById('equipamento-observacoes').value;
    
    if (!id) {
        const codigoExistente = equipamentos.find(eq => eq.codigo === codigo);
        if (codigoExistente) {
            alert('Já existe um equipamento com este código. Por favor, utilize um código único.');
            return;
        }
    }
    
    if (id) {
        const index = equipamentos.findIndex(eq => eq.id == id);
        if (index !== -1) {
            equipamentos[index] = { 
                ...equipamentos[index],
                codigo, 
                categoria,
                nome,  
                numeroSerie, 
                estado, 
                localizacao, 
                status,
                observacoes
            };
        }
    } else {
        const novoId = equipamentos.length > 0 ? Math.max(...equipamentos.map(eq => eq.id)) + 1 : 1;
        equipamentos.push({ 
            id: novoId, 
            codigo, 
            categoria,
            nome, 
            numeroSerie, 
            estado, 
            localizacao, 
            status,
            observacoes
        });
    }
    
    salvarEquipamentos();
    modalEquipamento.classList.remove('active');
    carregarEquipamentos();
    atualizarDashboard();
    
    alert('Equipamento salvo com sucesso!');
}

function carregarEquipamentos() {
    const tabela = document.getElementById('tabela-equipamentos').querySelector('tbody');
    tabela.innerHTML = '';
    
    const termoBusca = document.getElementById('busca-equipamento').value.toLowerCase();
    const filtroCategoria = document.getElementById('filtro-categoria').value;
    const filtroStatus = document.getElementById('filtro-status').value;
    
    let equipamentosFiltrados = equipamentos.filter(equipamento => {
        const atendeBusca = termoBusca === '' || 
            equipamento.codigo.toLowerCase().includes(termoBusca) ||
            equipamento.nome.toLowerCase().includes(termoBusca) ||
            (equipamento.numeroSerie && equipamento.numeroSerie.toLowerCase().includes(termoBusca));
        
        const atendeCategoria = filtroCategoria === '' || equipamento.categoria === filtroCategoria;
        const atendeStatus = filtroStatus === '' || equipamento.status === filtroStatus;
        
        return atendeBusca && atendeCategoria && atendeStatus;
    });
    
    if (equipamentosFiltrados.length === 0) {
        tabela.innerHTML = '<tr><td colspan="8" style="text-align: center;">Nenhum equipamento encontrado</td></tr>';
        return;
    }
    
    equipamentosFiltrados.forEach(equipamento => {
        const tr = document.createElement('tr');
        
        let statusClass = '';
        switch(equipamento.status) {
            case 'Disponível': statusClass = 'status-disponivel'; break;
            case 'Em uso': statusClass = 'status-emuso'; break;
            case 'Em manutenção': statusClass = 'status-manutencao'; break;
            case 'Descartado': statusClass = 'status-descartado'; break;
        }
        
        tr.innerHTML = `
            <td>${equipamento.codigo}</td>
            <td>${equipamento.categoria}</td>
            <td>${equipamento.nome}</td>
            <td>${equipamento.numeroSerie || 'N/A'}</td>
            <td>${equipamento.estado || 'N/A'}</td>
            <td>${equipamento.localizacao || 'N/A'}</td>
            <td><span class="status-badge ${statusClass}">${equipamento.status}</span></td>
            <td>
                <button class="btn btn-primary btn-sm btn-editar-equipamento" data-id="${equipamento.id}">Editar</button>
                <button class="btn btn-danger btn-sm btn-excluir-equipamento" data-id="${equipamento.id}">Excluir</button>
            </td>
        `;
        
        tabela.appendChild(tr);
    });
    
    // Adicionar eventos aos botões
    document.querySelectorAll('.btn-editar-equipamento').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const equipamento = equipamentos.find(eq => eq.id == id);
            if (equipamento) {
                abrirModalEquipamento(equipamento);
            }
        });
    });
    
    document.querySelectorAll('.btn-excluir-equipamento').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const equipamento = equipamentos.find(eq => eq.id == id);
            
            if (equipamento.status === 'Em uso') {
                alert('Não é possível excluir um equipamento que está em uso. Registre o retorno primeiro.');
                return;
            }
            
            if (equipamento.status === 'Em manutenção') {
                alert('Não é possível excluir um equipamento que está em manutenção.');
                return;
            }
            
            if (confirm('Tem certeza que deseja excluir este equipamento?')) {
                equipamentos = equipamentos.filter(eq => eq.id != id);
                salvarEquipamentos();
                carregarEquipamentos();
                atualizarDashboard();
                alert('Equipamento excluído com sucesso!');
            }
        });
    });
}

// ===== FUNÇÕES PARA TRANSFERÊNCIAS =====
function abrirModalTransferencia(transferencia = null) {
    const titulo = document.getElementById('modal-transferencia-titulo');
    const equipamentoSelect = document.getElementById('transferencia-equipamento');
    
    // Limpar e preencher o select de equipamentos disponíveis
    equipamentoSelect.innerHTML = '<option value="">Selecione um equipamento disponível...</option>';
    equipamentos.filter(eq => eq.status === 'Disponível').forEach(equipamento => {
        const option = document.createElement('option');
        option.value = equipamento.id;
        option.textContent = `${equipamento.codigo} - ${equipamento.nome}`;
        equipamentoSelect.appendChild(option);
    });
    
    if (transferencia) {
        titulo.textContent = 'Editar Transferência';
        document.getElementById('transferencia-id').value = transferencia.id;
        document.getElementById('transferencia-tipo').value = transferencia.tipo;
        document.getElementById('transferencia-equipamento').value = transferencia.equipamentoId;
        document.getElementById('transferencia-responsavel').value = transferencia.responsavel;
        document.getElementById('transferencia-destino').value = transferencia.destino;
        document.getElementById('transferencia-departamento').value = transferencia.departamento || '';
        document.getElementById('transferencia-data-saida').value = transferencia.dataSaida;
        document.getElementById('transferencia-data-previsao').value = transferencia.dataPrevisao || '';
        document.getElementById('transferencia-finalidade').value = transferencia.finalidade || '';
        document.getElementById('transferencia-observacoes').value = transferencia.observacoes || '';
    } else {
        titulo.textContent = 'Nova Transferência';
        formTransferencia.reset();
        document.getElementById('transferencia-id').value = '';
        
        const hoje = new Date().toISOString().split('T')[0];
        document.getElementById('transferencia-data-saida').value = hoje;
        
        const previsao = new Date();
        previsao.setDate(previsao.getDate() + 7);
        document.getElementById('transferencia-data-previsao').value = previsao.toISOString().split('T')[0];
    }
    
    modalTransferencia.classList.add('active');
}

function salvarTransferencia() {
    const id = document.getElementById('transferencia-id').value;
    const tipo = document.getElementById('transferencia-tipo').value;
    const equipamentoId = document.getElementById('transferencia-equipamento').value;
    const responsavel = document.getElementById('transferencia-responsavel').value;
    const destino = document.getElementById('transferencia-destino').value;
    const departamento = document.getElementById('transferencia-departamento').value;
    const dataSaida = document.getElementById('transferencia-data-saida').value;
    const dataPrevisao = document.getElementById('transferencia-data-previsao').value;
    const finalidade = document.getElementById('transferencia-finalidade').value;
    const observacoes = document.getElementById('transferencia-observacoes').value;
    
    if (!equipamentoId) {
        alert('Por favor, selecione um equipamento.');
        return;
    }
    
    if (!tipo) {
        alert('Por favor, selecione o tipo de transferência.');
        return;
    }
    
    const equipamento = equipamentos.find(eq => eq.id == equipamentoId);
    if (!equipamento) {
        alert('Equipamento não encontrado.');
        return;
    }
    
    if (equipamento.status !== 'Disponível' && !id) {
        alert('Este equipamento não está disponível para transferência.');
        return;
    }
    
    if (id) {
        const index = transferencias.findIndex(trans => trans.id == id);
        if (index !== -1) {
            transferencias[index] = { 
                ...transferencias[index],
                tipo,
                equipamentoId: parseInt(equipamentoId),
                responsavel,
                destino,
                departamento,
                dataSaida,
                dataPrevisao: dataPrevisao || null,
                finalidade,
                observacoes
            };
        }
    } else {
        const novoId = transferencias.length > 0 ? Math.max(...transferencias.map(trans => trans.id)) + 1 : 1;
        transferencias.push({ 
            id: novoId,
            tipo,
            equipamentoId: parseInt(equipamentoId),
            responsavel,
            destino,
            departamento,
            dataSaida,
            dataPrevisao: dataPrevisao || null,
            dataRetorno: null,
            estadoRetorno: null,
            finalidade,
            observacoes,
            observacoesRetorno: null,
            status: 'Ativo'
        });
        
        equipamento.status = 'Em uso';
        salvarEquipamentos();
    }
    
    salvarTransferencias();
    modalTransferencia.classList.remove('active');
    carregarTransferencias();
    atualizarDashboard();
    
    alert('Transferência registrada com sucesso!');
}

function carregarTransferencias() {
    const tabela = document.getElementById('tabela-transferencias').querySelector('tbody');
    tabela.innerHTML = '';
    
    const filtroTipo = document.getElementById('filtro-tipo-transferencia').value;
    const filtroStatus = document.getElementById('filtro-status-transferencia').value;
    
    let transferenciasFiltradas = transferencias;
    if (filtroTipo) {
        transferenciasFiltradas = transferenciasFiltradas.filter(trans => trans.tipo === filtroTipo);
    }
    if (filtroStatus) {
        transferenciasFiltradas = transferenciasFiltradas.filter(trans => trans.status === filtroStatus);
    }
    
    if (transferenciasFiltradas.length === 0) {
        tabela.innerHTML = '<tr><td colspan="8" style="text-align: center;">Nenhuma transferência encontrada</td></tr>';
        return;
    }
    
    transferenciasFiltradas.forEach(transferencia => {
        const equipamento = equipamentos.find(eq => eq.id == transferencia.equipamentoId);
        if (!equipamento) return;
        
        const tr = document.createElement('tr');
        
        let statusText = transferencia.status;
        let statusClass = '';
        
        if (transferencia.status === 'Ativo' && transferencia.dataPrevisao) {
            const hoje = new Date();
            const previsao = new Date(transferencia.dataPrevisao);
            if (hoje > previsao) {
                statusText = 'Atrasado';
                statusClass = 'status-descartado';
            } else {
                statusText = 'Ativo';
                statusClass = 'status-emuso';
            }
        } else if (transferencia.status === 'Ativo') {
            statusText = 'Ativo';
            statusClass = 'status-emuso';
        } else if (transferencia.status === 'Finalizado') {
            statusClass = 'status-disponivel';
        }
        
        let tipoClass = '';
        switch(transferencia.tipo) {
            case 'Empréstimo': tipoClass = 'tipo-emprestimo'; break;
            case 'Alocação Departamental': tipoClass = 'tipo-alocacao-departamental'; break;
            case 'Alocação Orgânica': tipoClass = 'tipo-alocacao-organica'; break;
            case 'Transferência Externa': tipoClass = 'tipo-transferencia-externa'; break;
        }
        
        tr.innerHTML = `
            <td>${equipamento.codigo} - ${equipamento.nome}</td>
            <td><span class="status-badge ${tipoClass}">${transferencia.tipo}</span></td>
            <td>${transferencia.destino}</td>
            <td>${transferencia.responsavel}</td>
            <td>${formatarData(transferencia.dataSaida)}</td>
            <td>${transferencia.dataPrevisao ? formatarData(transferencia.dataPrevisao) : 'Permanente'}</td>
            <td><span class="status-badge ${statusClass}">${statusText}</span></td>
            <td>
                ${transferencia.status === 'Ativo' && (transferencia.tipo === 'Empréstimo' || transferencia.dataPrevisao) ? 
                    `<button class="btn btn-success btn-sm btn-retornar" data-id="${transferencia.id}">Retornar</button>` : 
                    ''
                }
                <button class="btn btn-info btn-sm btn-detalhes-transferencia" data-id="${transferencia.id}">Detalhes</button>
            </td>
        `;
        
        tabela.appendChild(tr);
    });
    
    // Adicionar eventos aos botões
    document.querySelectorAll('.btn-retornar').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const transferencia = transferencias.find(trans => trans.id == id);
            if (transferencia) {
                abrirModalRetorno(transferencia);
            }
        });
    });
    
    document.querySelectorAll('.btn-detalhes-transferencia').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const transferencia = transferencias.find(trans => trans.id == id);
            if (transferencia) {
                mostrarDetalhesTransferencia(transferencia);
            }
        });
    });
}

function abrirModalRetorno(transferencia) {
    const equipamento = equipamentos.find(eq => eq.id == transferencia.equipamentoId);
    if (!equipamento) return;
    
    document.getElementById('devolucao-id').value = transferencia.id;
    document.getElementById('devolucao-equipamento').value = `${equipamento.codigo} - ${equipamento.nome}`;
    document.getElementById('devolucao-responsavel').value = `${transferencia.responsavel} - ${transferencia.destino}`;
    document.getElementById('devolucao-data-saida').value = formatarData(transferencia.dataSaida);
    
    const hoje = new Date().toISOString().split('T')[0];
    document.getElementById('devolucao-data-retorno').value = hoje;
    
    modalDevolucao.classList.add('active');
}

function registrarRetorno() {
    const id = document.getElementById('devolucao-id').value;
    const dataRetorno = document.getElementById('devolucao-data-retorno').value;
    const estado = document.getElementById('devolucao-estado').value;
    const observacoes = document.getElementById('devolucao-observacoes').value;
    
    const transferencia = transferencias.find(trans => trans.id == id);
    if (!transferencia) return;
    
    transferencia.dataRetorno = dataRetorno;
    transferencia.estadoRetorno = estado;
    transferencia.status = 'Finalizado';
    if (observacoes) {
        transferencia.observacoesRetorno = observacoes;
    }
    
    const equipamento = equipamentos.find(eq => eq.id == transferencia.equipamentoId);
    if (equipamento) {
        equipamento.status = 'Disponível';
        equipamento.estado = estado;
        if (observacoes) {
            equipamento.observacoes = (equipamento.observacoes ? equipamento.observacoes + '\n' : '') + 
                `Retorno em ${formatarData(dataRetorno)}: ${observacoes}`;
        }
    }
    
    salvarTransferencias();
    salvarEquipamentos();
    
    modalDevolucao.classList.remove('active');
    carregarTransferencias();
    carregarEquipamentos();
    atualizarDashboard();
    
    alert('Retorno registrado com sucesso!');
}

function mostrarDetalhesTransferencia(transferencia) {
    const equipamento = equipamentos.find(eq => eq.id == transferencia.equipamentoId);
    let detalhes = `Detalhes da Transferência:\n\n`;
    detalhes += `Equipamento: ${equipamento ? equipamento.nome : 'Não encontrado'}\n`;
    detalhes += `Tipo: ${transferencia.tipo}\n`;
    detalhes += `Responsável: ${transferencia.responsavel}\n`;
    detalhes += `Destino: ${transferencia.destino}\n`;
    detalhes += `Data de Saída: ${formatarData(transferencia.dataSaida)}\n`;
    
    if (transferencia.dataPrevisao) {
        detalhes += `Previsão de Retorno: ${formatarData(transferencia.dataPrevisao)}\n`;
    } else {
        detalhes += `Previsão de Retorno: Transferência permanente\n`;
    }
    
    if (transferencia.dataRetorno) {
        detalhes += `Data de Retorno: ${formatarData(transferencia.dataRetorno)}\n`;
        detalhes += `Estado no Retorno: ${transferencia.estadoRetorno}\n`;
    }
    
    if (transferencia.finalidade) {
        detalhes += `Finalidade: ${transferencia.finalidade}\n`;
    }
    
    if (transferencia.observacoes) {
        detalhes += `Observações: ${transferencia.observacoes}\n`;
    }
    
    if (transferencia.observacoesRetorno) {
        detalhes += `Observações do Retorno: ${transferencia.observacoesRetorno}\n`;
    }
    
    alert(detalhes);
}

// ===== FUNÇÕES PARA MANUTENÇÕES =====
function abrirModalManutencao(manutencao = null) {
    const titulo = document.getElementById('modal-manutencao-titulo');
    const equipamentoSelect = document.getElementById('manutencao-equipamento');
    
    equipamentoSelect.innerHTML = '<option value="">Selecione um equipamento...</option>';
    equipamentos.forEach(equipamento => {
        const option = document.createElement('option');
        option.value = equipamento.id;
        option.textContent = `${equipamento.codigo} - ${equipamento.nome}`;
        equipamentoSelect.appendChild(option);
    });
    
    if (manutencao) {
        titulo.textContent = 'Editar Manutenção';
        document.getElementById('manutencao-id').value = manutencao.id;
        document.getElementById('manutencao-equipamento').value = manutencao.equipamentoId;
        document.getElementById('manutencao-data').value = manutencao.data;
        document.getElementById('manutencao-tipo').value = manutencao.tipo;
        document.getElementById('manutencao-descricao').value = manutencao.descricao;
        document.getElementById('manutencao-tecnico').value = manutencao.tecnico;
        document.getElementById('manutencao-custo').value = manutencao.custo || '';
        document.getElementById('manutencao-observacoes').value = manutencao.observacoes || '';
    } else {
        titulo.textContent = 'Nova Manutenção';
        formManutencao.reset();
        document.getElementById('manutencao-id').value = '';
        const hoje = new Date().toISOString().split('T')[0];
        document.getElementById('manutencao-data').value = hoje;
    }
    
    modalManutencao.classList.add('active');
}

function salvarManutencao() {
    const id = document.getElementById('manutencao-id').value;
    const equipamentoId = document.getElementById('manutencao-equipamento').value;
    const data = document.getElementById('manutencao-data').value;
    const tipo = document.getElementById('manutencao-tipo').value;
    const descricao = document.getElementById('manutencao-descricao').value;
    const tecnico = document.getElementById('manutencao-tecnico').value;
    const custo = document.getElementById('manutencao-custo').value;
    const observacoes = document.getElementById('manutencao-observacoes').value;
    
    if (!equipamentoId) {
        alert('Por favor, selecione um equipamento.');
        return;
    }
    
    const equipamento = equipamentos.find(eq => eq.id == equipamentoId);
    if (!equipamento) {
        alert('Equipamento não encontrado.');
        return;
    }
    
    if (id) {
        const index = manutencoes.findIndex(man => man.id == id);
        if (index !== -1) {
            manutencoes[index] = { 
                ...manutencoes[index],
                equipamentoId: parseInt(equipamentoId),
                data,
                tipo,
                descricao,
                tecnico,
                custo: custo ? parseFloat(custo) : null,
                observacoes
            };
        }
    } else {
        const novoId = manutencoes.length > 0 ? Math.max(...manutencoes.map(man => man.id)) + 1 : 1;
        manutencoes.push({ 
            id: novoId,
            equipamentoId: parseInt(equipamentoId),
            data,
            tipo,
            descricao,
            tecnico,
            custo: custo ? parseFloat(custo) : null,
            observacoes
        });
        
        equipamento.status = 'Em manutenção';
        salvarEquipamentos();
    }
    
    salvarManutencoes();
    modalManutencao.classList.remove('active');
    carregarManutencoes();
    atualizarDashboard();
    
    alert('Manutenção registrada com sucesso!');
}

function finalizarManutencao(manutencaoId) {
    const manutencao = manutencoes.find(man => man.id == manutencaoId);
    if (!manutencao) return;
    
    const equipamento = equipamentos.find(eq => eq.id == manutencao.equipamentoId);
    if (equipamento) {
        equipamento.status = 'Disponível';
        salvarEquipamentos();
        
        carregarManutencoes();
        carregarEquipamentos();
        atualizarDashboard();
        
        alert('Manutenção finalizada e equipamento disponibilizado!');
    }
}

function carregarManutencoes() {
    const tabela = document.getElementById('tabela-manutencoes').querySelector('tbody');
    tabela.innerHTML = '';
    
    const filtroTipo = document.getElementById('filtro-tipo-manutencao').value;
    
    let manutencoesFiltradas = manutencoes;
    if (filtroTipo) {
        manutencoesFiltradas = manutencoes.filter(man => man.tipo === filtroTipo);
    }
    
    if (manutencoesFiltradas.length === 0) {
        tabela.innerHTML = '<tr><td colspan="7" style="text-align: center;">Nenhuma manutenção encontrada</td></tr>';
        return;
    }
    
    manutencoesFiltradas.forEach(manutencao => {
        const equipamento = equipamentos.find(eq => eq.id == manutencao.equipamentoId);
        if (!equipamento) return;
        
        const tr = document.createElement('tr');
        const emManutencao = equipamento.status === 'Em manutenção';
        
        tr.innerHTML = `
            <td>${equipamento.codigo} - ${equipamento.nome}</td>
            <td>${formatarData(manutencao.data)}</td>
            <td>${manutencao.tipo}</td>
            <td>${manutencao.descricao}</td>
            <td>${manutencao.tecnico}</td>
            <td>${manutencao.custo ? 'MT ' + manutencao.custo.toFixed(2) : 'N/A'}</td>
            <td>
                ${emManutencao ? 
                    `<button class="btn btn-success btn-sm btn-finalizar-manutencao" data-id="${manutencao.id}">Finalizar</button>` : 
                    ''
                }
                <button class="btn btn-info btn-sm btn-detalhes-manutencao" data-id="${manutencao.id}">Detalhes</button>
            </td>
        `;
        
        tabela.appendChild(tr);
    });
    
    document.querySelectorAll('.btn-finalizar-manutencao').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            if (confirm('Tem certeza que deseja finalizar esta manutenção?')) {
                finalizarManutencao(id);
            }
        });
    });
    
    document.querySelectorAll('.btn-detalhes-manutencao').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const manutencao = manutencoes.find(man => man.id == id);
            if (manutencao) {
                const equipamento = equipamentos.find(eq => eq.id == manutencao.equipamentoId);
                alert(`Detalhes da manutenção:\nEquipamento: ${equipamento.nome}\nData: ${formatarData(manutencao.data)}\nTipo: ${manutencao.tipo}\nDescrição: ${manutencao.descricao}\nTécnico: ${manutencao.tecnico}${manutencao.custo ? '\nCusto: MT ' + manutencao.custo.toFixed(2) : ''}${manutencao.observacoes ? '\nObservações: ' + manutencao.observacoes : ''}`);
            }
        });
    });
}

// ===== FUNÇÕES PARA RELATÓRIOS =====
function gerarRelatorio(tipo) {
    const relatorioGerado = document.getElementById('relatorio-gerado');
    const relatorioTitulo = document.getElementById('relatorio-titulo');
    const relatorioConteudo = document.getElementById('relatorio-conteudo');
    
    relatorioGerado.style.display = 'block';
    
    let html = '';
    
    switch(tipo) {
        case 'equipamentos':
            relatorioTitulo.textContent = 'Relatório de Equipamentos';
            html = gerarRelatorioEquipamentos();
            break;
        case 'transferencias':
            relatorioTitulo.textContent = 'Relatório de Transferências';
            html = gerarRelatorioTransferencias();
            break;
        case 'manutencoes':
            relatorioTitulo.textContent = 'Relatório de Manutenções';
            html = gerarRelatorioManutencoes();
            break;
        case 'status':
            relatorioTitulo.textContent = 'Relatório de Status';
            html = gerarRelatorioStatus();
            break;
    }
    
    relatorioConteudo.innerHTML = html;
    relatorioGerado.scrollIntoView({ behavior: 'smooth' });
}

function gerarRelatorioEquipamentos() {
    let html = `
        <p><strong>Data de emissão:</strong> ${new Date().toLocaleDateString('pt-BR')}</p>
        <p><strong>Total de equipamentos:</strong> ${equipamentos.length}</p>
        <table class="relatorio-table">
            <thead>
                <tr>
                    <th>Código</th>
                    <th>Categoria</th>
                    <th>Nome/Modelo</th>
                    <th>Nº Série</th>
                    <th>Estado</th>
                    <th>Localização</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    equipamentos.forEach(equipamento => {
        html += `
            <tr>
                <td>${equipamento.codigo}</td>
                   <td>${equipamento.categoria}</td>
                <td>${equipamento.nome}</td>
                <td>${equipamento.numeroSerie || 'N/A'}</td>
                <td>${equipamento.estado || 'N/A'}</td>
                <td>${equipamento.localizacao || 'N/A'}</td>
                <td>${equipamento.status}</td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    return html;
}

function gerarRelatorioTransferencias() {
    const transferenciasAtivas = transferencias.filter(trans => trans.status === 'Ativo');
    const transferenciasFinalizadas = transferencias.filter(trans => trans.status === 'Finalizado');
    
    let html = `
        <p><strong>Data de emissão:</strong> ${new Date().toLocaleDateString('pt-BR')}</p>
        <p><strong>Transferências ativas:</strong> ${transferenciasAtivas.length}</p>
        <p><strong>Transferências finalizadas:</strong> ${transferenciasFinalizadas.length}</p>
        <h3>Transferências Ativas</h3>
    `;
    
    if (transferenciasAtivas.length > 0) {
        html += `
            <table class="relatorio-table">
                <thead>
                    <tr>
                        <th>Equipamento</th>
                        <th>Tipo</th>
                        <th>Responsável</th>
                        <th>Destino</th>
                        <th>Data Saída</th>
                        <th>Previsão Retorno</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        transferenciasAtivas.forEach(transferencia => {
            const equipamento = equipamentos.find(eq => eq.id == transferencia.equipamentoId);
            if (!equipamento) return;
            
            html += `
                <tr>
                    <td>${equipamento.codigo} - ${equipamento.nome}</td>
                    <td>${transferencia.tipo}</td>
                    <td>${transferencia.responsavel}</td>
                    <td>${transferencia.destino}</td>
                    <td>${formatarData(transferencia.dataSaida)}</td>
                    <td>${transferencia.dataPrevisao ? formatarData(transferencia.dataPrevisao) : 'Permanente'}</td>
                </tr>
            `;
        });
        
        html += '</tbody></table>';
    } else {
        html += '<p>Não há transferências ativas.</p>';
    }
    
    return html;
}

function gerarRelatorioManutencoes() {
    const trintaDiasAtras = new Date();
    trintaDiasAtras.setDate(trintaDiasAtras.getDate() - 30);
    
    const manutencoesRecentes = manutencoes.filter(man => {
        const dataManutencao = new Date(man.data);
        return dataManutencao >= trintaDiasAtras;
    });
    
    let html = `
        <p><strong>Data de emissão:</strong> ${new Date().toLocaleDateString('pt-BR')}</p>
        <p><strong>Período:</strong> Últimos 30 dias</p>
        <p><strong>Total de manutenções:</strong> ${manutencoesRecentes.length}</p>
    `;
    
    if (manutencoesRecentes.length > 0) {
        const custoTotal = manutencoesRecentes.reduce((total, man) => total + (man.custo || 0), 0);
        
        html += `
            <p><strong>Custo total:</strong> MT ${custoTotal.toFixed(2)}</p>
            <table class="relatorio-table">
                <thead>
                    <tr>
                        <th>Equipamento</th>
                        <th>Data</th>
                        <th>Tipo</th>
                        <th>Descrição</th>
                        <th>Técnico</th>
                        <th>Custo (MT)</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        manutencoesRecentes.forEach(manutencao => {
            const equipamento = equipamentos.find(eq => eq.id == manutencao.equipamentoId);
            if (!equipamento) return;
            
            html += `
                <tr>
                    <td>${equipamento.codigo} - ${equipamento.nome}</td>
                    <td>${formatarData(manutencao.data)}</td>
                    <td>${manutencao.tipo}</td>
                    <td>${manutencao.descricao}</td>
                    <td>${manutencao.tecnico}</td>
                    <td>${manutencao.custo ? manutencao.custo.toFixed(2) : 'N/A'}</td>
                </tr>
            `;
        });
        
        html += '</tbody></table>';
    } else {
        html += '<p>Não há manutenções registradas nos últimos 30 dias.</p>';
    }
    
    return html;
}

function gerarRelatorioStatus() {
    const statusCount = {
        'Disponível': equipamentos.filter(eq => eq.status === 'Disponível').length,
        'Em uso': equipamentos.filter(eq => eq.status === 'Em uso').length,
        'Em manutenção': equipamentos.filter(eq => eq.status === 'Em manutenção').length,
        'Descartado': equipamentos.filter(eq => eq.status === 'Descartado').length
    };
    
    let html = `
        <p><strong>Data de emissão:</strong> ${new Date().toLocaleDateString('pt-BR')}</p>
        <p><strong>Total de equipamentos:</strong> ${equipamentos.length}</p>
        <h3>Distribuição por Status</h3>
        <table class="relatorio-table">
            <thead>
                <tr>
                    <th>Status</th>
                    <th>Quantidade</th>
                    <th>Percentual</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    Object.keys(statusCount).forEach(status => {
        const percentual = equipamentos.length > 0 ? ((statusCount[status] / equipamentos.length) * 100).toFixed(1) : '0.0';
        html += `
            <tr>
                <td>${status}</td>
                <td>${statusCount[status]}</td>
                <td>${percentual}%</td>
            </tr>
        `;
    });
    
    html += `
            </tbody>
        </table>
        <h3>Detalhes por Equipamento</h3>
        <table class="relatorio-table">
            <thead>
                <tr>
                    <th>Código</th>
                    
                    <th>Nome/Modelo</th>
                    
                    <th>Status</th>
                    <th>Localização</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    equipamentos.forEach(equipamento => {
        html += `
            <tr>
                <td>${equipamento.codigo}</td>
                <td>${equipamento.nome}</td>
                <td>${equipamento.categoria}</td>
                <td>${equipamento.status}</td>
                <td>${equipamento.localizacao || 'N/A'}</td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    return html;
}

function imprimirRelatorio() {
    const relatorioConteudo = document.getElementById('relatorio-conteudo');
    const relatorioTitulo = document.getElementById('relatorio-titulo').textContent;
    
    const janelaImpressao = window.open('', '_blank');
    janelaImpressao.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${relatorioTitulo}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #2c3e50; }
                table { width: 100%; border-collapse: collapse; margin-top: 15px; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f2f2f2; }
                .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
                .logo { font-size: 20px; font-weight: bold; }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="logo">Gestão de Equipamentos TI</div>
                <div>${new Date().toLocaleDateString('pt-BR')}</div>
            </div>
            <h1>${relatorioTitulo}</h1>
            ${relatorioConteudo.innerHTML}
        </body>
        </html>
    `);
    janelaImpressao.document.close();
    janelaImpressao.focus();
    
    setTimeout(() => {
        janelaImpressao.print();
    }, 250);
}

// ===== FUNÇÕES AUXILIARES =====
function formatarData(dataString) {
    if (!dataString) return 'N/A';
    const data = new Date(dataString);
    return data.toLocaleDateString('pt-BR');
}

function atualizarDashboard() {
    // Atualizar totais
    document.getElementById('total-equipamentos').textContent = equipamentos.length;
    document.getElementById('equipamentos-disponiveis').textContent = 
        equipamentos.filter(eq => eq.status === 'Disponível').length;
    document.getElementById('transferencias-ativas').textContent = 
        transferencias.filter(trans => trans.status === 'Ativo').length;
    document.getElementById('equipamentos-manutencao').textContent = 
        equipamentos.filter(eq => eq.status === 'Em manutenção').length;
    
    // Atualizar tabela de equipamentos recentes
    const tabela = document.getElementById('recent-equipments').querySelector('tbody');
    tabela.innerHTML = '';
    
    const recentes = [...equipamentos].sort((a, b) => b.id - a.id).slice(0, 5);
    
    if (recentes.length === 0) {
        tabela.innerHTML = '<tr><td colspan="4" style="text-align: center;">Nenhum equipamento cadastrado</td></tr>';
        return;
    }
    
    recentes.forEach(equipamento => {
        const tr = document.createElement('tr');
        
        let statusClass = '';
        switch(equipamento.status) {
            case 'Disponível': statusClass = 'status-disponivel'; break;
            case 'Em uso': statusClass = 'status-emuso'; break;
            case 'Em manutenção': statusClass = 'status-manutencao'; break;
            case 'Descartado': statusClass = 'status-descartado'; break;
        }
        
        tr.innerHTML = `
            <td>${equipamento.codigo}</td>
            <td>${equipamento.categoria}</td>
            <td>${equipamento.nome}</td>
            <td><span class="status-badge ${statusClass}">${equipamento.status}</span></td>
        `;
        
        tabela.appendChild(tr);
    });
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    // Configurar datas atuais
    const hoje = new Date().toISOString().split('T')[0];
    document.getElementById('transferencia-data-saida').value = hoje;
    document.getElementById('manutencao-data').value = hoje;
    document.getElementById('devolucao-data-retorno').value = hoje;
    
    // Definir previsão padrão (7 dias)
    const previsao = new Date();
    previsao.setDate(previsao.getDate() + 7);
    document.getElementById('transferencia-data-previsao').value = previsao.toISOString().split('T')[0];
    
    // Carregar dados iniciais
    carregarEquipamentos();
    carregarTransferencias();
    carregarManutencoes();
    atualizarDashboard();
    
    // Event listeners para filtros
    document.getElementById('busca-equipamento').addEventListener('input', carregarEquipamentos);
    document.getElementById('filtro-categoria').addEventListener('change', carregarEquipamentos);
    document.getElementById('filtro-status').addEventListener('change', carregarEquipamentos);
    document.getElementById('filtro-tipo-transferencia').addEventListener('change', carregarTransferencias);
    document.getElementById('filtro-status-transferencia').addEventListener('change', carregarTransferencias);
    document.getElementById('filtro-tipo-manutencao').addEventListener('change', carregarManutencoes);
});