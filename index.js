// Importa a função de criação de item da lista
import { createListItem } from './addItem.js';

const itemInput = document.getElementById('itemInput');
const addButton = document.getElementById('addButton');
const itemList = document.getElementById('itemList');

// Exporta a função para que addItem.js possa usá-la
export function setupItemListeners(item) {
    // Usa querySelector para encontrar os botões dentro do item
    const editIconBtn = item.querySelector('.btn-edit-icon');
    const deleteBtn = item.querySelector('.btn-delete');
    
    if (deleteBtn) {
        // Event Listener para o botão 'Excluir'
        deleteBtn.addEventListener('click', () => {
            item.remove();
        });
    }

    if (editIconBtn) {
        // Event Listener para o botão 'Editar'
        editIconBtn.addEventListener('click', () => {
            toggleEditMode(item);
        });
    }
}

/**
 * Adiciona um novo item à lista.
 */
function addItem() {
    const itemText = itemInput.value.trim();

    if (itemText !== "") {
        const newItem = createListItem(itemText); // Chama a função importada
        itemList.appendChild(newItem);
        itemInput.value = ""; // Limpa o input
    } else {
        alert("Por favor, digite um item.");
    }
}

/**
 * Alterna o modo de edição para um item (span -> input).
 */
function toggleEditMode(item) {
    const textSpan = item.querySelector('.item-text');
    const actionsDiv = item.querySelector('.actions');
    
    const isEditing = item.querySelector('.edit-input');
    if (isEditing) return;

    // Entra no modo de Edição
    const currentText = textSpan.textContent;
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'edit-input';
    input.value = currentText;
    
    const saveBtn = document.createElement('button');
    saveBtn.className = 'btn btn-save';
    saveBtn.innerHTML = '<i class="fas fa-check"></i> Salvar';
    
    item.replaceChild(input, textSpan);
    actionsDiv.innerHTML = ''; 
    actionsDiv.appendChild(saveBtn);
    
    input.focus(); 
    
    const saveEdit = () => {
        const newText = input.value.trim();
        if (newText !== "") {
            // Sai do modo de Edição
            textSpan.textContent = newText;
            item.replaceChild(textSpan, input);
            
            // Recria e reconfigura os botões de ação originais
            actionsDiv.innerHTML = '';
            const editIconBtn = document.createElement('button');
            editIconBtn.className = 'btn btn-icon btn-edit-icon';
            editIconBtn.innerHTML = '<i class="fas fa-pencil-alt"></i>';
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn btn-delete';
            deleteBtn.innerHTML = '<i class="fas fa-trash-alt"></i> Excluir';

            actionsDiv.appendChild(editIconBtn);
            actionsDiv.appendChild(deleteBtn);

            // RECONFIGURA OS LISTENERS NOS NOVOS BOTÕES
            setupItemListeners(item); 
        } else {
            alert("O item não pode ser vazio.");
            input.focus();
        }
    };

    saveBtn.addEventListener('click', saveEdit);

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            saveEdit();
        }
    });
}


// --- Inicialização ---

document.addEventListener('DOMContentLoaded', () => {
    // Inicializa os event listeners para os itens de exemplo já existentes
    itemList.querySelectorAll('.list-item').forEach(item => {
        setupItemListeners(item);
    });

    // Event Listeners principais para o botão adicionar e input
    addButton.addEventListener('click', addItem);
    itemInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addItem();
        }
    });
});