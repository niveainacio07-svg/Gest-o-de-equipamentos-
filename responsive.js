// Este arquivo pode conter funções específicas para responsividade
// que podem ser adicionadas no futuro para melhorar a experiência em dispositivos móveis

// Exemplo de função para ajustar tabelas em dispositivos móveis
function ajustarTabelasParaMobile() {
    const tables = document.querySelectorAll('table');
    
    tables.forEach(table => {
        if (window.innerWidth < 768) {
            table.classList.add('table-responsive');
        } else {
            table.classList.remove('table-responsive');
        }
    });
}

// Adicionar evento de redimensionamento da janela
window.addEventListener('resize', ajustarTabelasParaMobile);

// Executar na inicialização
ajustarTabelasParaMobile();