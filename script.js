let tarefas = [];

document.getElementById('form-tarefa').addEventListener('submit', function(e) {
  e.preventDefault();
  const texto = document.getElementById('input-tarefa').value;
  // BUG: permite adicionar tarefa vazia
  tarefas.push({ texto, status: 'pendente' });
  renderizar();
});

function renderizar() {
  const lista = document.getElementById('lista-tarefas');
  lista.innerHTML = '';
  tarefas.forEach((tarefa, index) => {
    const li = document.createElement('li');
    li.textContent = tarefa.texto;
    if (tarefa.status === 'concluida') li.classList.add('concluida');

    const btnConcluir = document.createElement('button');
    btnConcluir.textContent = '✔';
    btnConcluir.onclick = () => {
      // BUG: não salva corretamente o status
      tarefa.status = 'concluida';
      renderizar();
    };

    const btnExcluir = document.createElement('button');
    btnExcluir.textContent = '✖';
    btnExcluir.onclick = () => {
      tarefas.splice(index, 1);
      renderizar();
    };

    li.appendChild(btnConcluir);
    li.appendChild(btnExcluir);
    lista.appendChild(li);
  });
}

function filtrar(filtro) {
  // BUG: filtro não funciona corretamente
  if (filtro === 'todas') renderizar();
  else {
    const lista = document.getElementById('lista-tarefas');
    lista.innerHTML = '';
    tarefas.forEach((tarefa, index) => {
      if (tarefa.status === filtro) {
        const li = document.createElement('li');
        li.textContent = tarefa.texto;
        lista.appendChild(li);
      }
    });
  }
}
