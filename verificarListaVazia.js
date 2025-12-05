import { setupItemListeners } from './script.js';

/**
 * Cria um novo elemento <li> com as classes e botões necessários.
 * @param {string} text - O texto do novo item.
 * @returns {HTMLLIElement} O novo elemento <li>.
 */
export function createListItem(text) {
    const li = document.createElement('li');
    li.className = 'list-item';
    
    const span = document.createElement('span');
    span.className = 'item-text';
    span.textContent = text;
    
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'actions';

    // Botão de Editar (Ícone de Lápis)
    const editIconBtn = document.createElement('button');
    editIconBtn.className = 'btn btn-icon btn-edit-icon';
    editIconBtn.innerHTML = '<i class="fas fa-pencil-alt"></i>';

    // Botão de Excluir
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-delete';
    deleteBtn.innerHTML = '<i class="fas fa-trash-alt"></i> Excluir';

    actionsDiv.appendChild(editIconBtn);
    actionsDiv.appendChild(deleteBtn);
    
    li.appendChild(span);
    li.appendChild(actionsDiv);

    // Configura os event listeners para os botões do novo item
    setupItemListeners(li);

    return li;
}