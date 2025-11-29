let owners = [];
let pets = [];

function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.add('hidden'));
    
    document.getElementById(pageId).classList.remove('hidden');
    
    if (pageId === 'pets-page') {
        updateOwnerSelect();
    }
    
    if (pageId === 'list-page') {
        updateTable();
    }
}

function clearErrors() {
    const errors = document.querySelectorAll('.error');
    errors.forEach(error => error.textContent = '');
}

function validateOwner() {
    clearErrors();
    let isValid = true;
    
    const id = document.getElementById('owner-id').value.trim();
    const nombre = document.getElementById('owner-nombre').value.trim();
    const correo = document.getElementById('owner-correo').value.trim();
    const telefono = document.getElementById('owner-telefono').value.trim();
    
    if (!id) {
        document.getElementById('owner-id-error').textContent = 'La identificación es obligatoria';
        isValid = false;
    } else if (owners.some(owner => owner.id === id)) {
        document.getElementById('owner-id-error').textContent = 'Esta identificación ya existe';
        isValid = false;
    }
    
    if (!nombre) {
        document.getElementById('owner-nombre-error').textContent = 'El nombre es obligatorio';
        isValid = false;
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombre)) {
        document.getElementById('owner-nombre-error').textContent = 'Solo se permiten caracteres alfabéticos';
        isValid = false;
    }
    
    if (!correo) {
        document.getElementById('owner-correo-error').textContent = 'El correo es obligatorio';
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
        document.getElementById('owner-correo-error').textContent = 'Formato de correo inválido';
        isValid = false;
    }
    
    if (telefono && !/^\d{8,15}$/.test(telefono)) {
        document.getElementById('owner-telefono-error').textContent = 'Debe tener entre 8 y 15 dígitos';
        isValid = false;
    }
    
    return isValid;
}

function saveOwner() {
    if (!validateOwner()) {
        return;
    }
    
    const owner = {
        id: document.getElementById('owner-id').value.trim(),
        nombre: document.getElementById('owner-nombre').value.trim(),
        correo: document.getElementById('owner-correo').value.trim(),
        telefono: document.getElementById('owner-telefono').value.trim(),
        direccion: document.getElementById('owner-direccion').value.trim()
    };
    
    owners.push(owner);
    
    document.getElementById('owner-id').value = '';
    document.getElementById('owner-nombre').value = '';
    document.getElementById('owner-correo').value = '';
    document.getElementById('owner-telefono').value = '';
    document.getElementById('owner-direccion').value = '';
    
    alert('Dueño registrado exitosamente');
    displayOwners();
}

function displayOwners() {
    const ownersList = document.getElementById('owners-list');
    const ownersCount = document.getElementById('owners-count');
    
    ownersCount.textContent = owners.length;
    ownersList.innerHTML = '';
    
    owners.forEach(owner => {
        const div = document.createElement('div');
        div.className = 'owner-item';
        div.innerHTML = `
            <p class="name">${owner.nombre}</p>
            <p class="details">ID: ${owner.id} | ${owner.correo}</p>
        `;
        ownersList.appendChild(div);
    });
}

function updateOwnerSelect() {
    const select = document.getElementById('pet-dueno');
    select.innerHTML = '<option value="">Seleccione un dueño</option>';
    
    owners.forEach(owner => {
        const option = document.createElement('option');
        option.value = owner.id;
        option.textContent = `${owner.nombre} - ${owner.id}`;
        select.appendChild(option);
    });
}

function validatePet() {
    clearErrors();
    let isValid = true;
    
    const id = document.getElementById('pet-id').value.trim();
    const nombre = document.getElementById('pet-nombre').value.trim();
    const fecha = document.getElementById('pet-fecha').value;
    const dueno = document.getElementById('pet-dueno').value;
    
    if (!id) {
        document.getElementById('pet-id-error').textContent = 'La identificación es obligatoria';
        isValid = false;
    } else if (pets.some(pet => pet.id === id)) {
        document.getElementById('pet-id-error').textContent = 'Esta identificación ya existe';
        isValid = false;
    }
    
    if (!nombre) {
        document.getElementById('pet-nombre-error').textContent = 'El nombre es obligatorio';
        isValid = false;
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombre)) {
        document.getElementById('pet-nombre-error').textContent = 'Solo se permiten letras';
        isValid = false;
    }
    
    if (!fecha) {
        document.getElementById('pet-fecha-error').textContent = 'La fecha es obligatoria';
        isValid = false;
    } else if (new Date(fecha) > new Date()) {
        document.getElementById('pet-fecha-error').textContent = 'La fecha no puede ser futura';
        isValid = false;
    }
    
    if (!dueno) {
        document.getElementById('pet-dueno-error').textContent = 'Debe seleccionar un dueño';
        isValid = false;
    }
    
    return isValid;
}

function savePet() {
    if (!validatePet()) {
        return;
    }
    
    const pet = {
        id: document.getElementById('pet-id').value.trim(),
        nombre: document.getElementById('pet-nombre').value.trim(),
        tipo: document.getElementById('pet-tipo').value,
        fechaNacimiento: document.getElementById('pet-fecha').value,
        dueno: document.getElementById('pet-dueno').value
    };
    
    pets.push(pet);
    
    document.getElementById('pet-id').value = '';
    document.getElementById('pet-nombre').value = '';
    document.getElementById('pet-tipo').value = 'perro';
    document.getElementById('pet-fecha').value = '';
    document.getElementById('pet-dueno').value = '';
    
    alert('Mascota registrada exitosamente');
    displayPets();
}

function displayPets() {
    const petsList = document.getElementById('pets-list');
    const petsCount = document.getElementById('pets-count');
    
    petsCount.textContent = pets.length;
    petsList.innerHTML = '';
    
    pets.forEach(pet => {
        const div = document.createElement('div');
        div.className = 'pet-item';
        div.innerHTML = `
            <p class="name">${pet.nombre} (${pet.tipo})</p>
            <p class="details">ID: ${pet.id}</p>
        `;
        petsList.appendChild(div);
    });
}

function updateTable() {
    const tableBody = document.getElementById('table-body');
    const noData = document.getElementById('no-data');
    
    tableBody.innerHTML = '';
    
    if (pets.length === 0) {
        noData.classList.remove('hidden');
    } else {
        noData.classList.add('hidden');
        
        pets.forEach(pet => {
            const owner = owners.find(o => o.id === pet.dueno);
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${owner ? owner.nombre : 'N/A'}</td>
                <td>${pet.nombre}</td>
                <td style="text-transform: capitalize;">${pet.tipo}</td>
                <td>${pet.fechaNacimiento}</td>
            `;
            tableBody.appendChild(row);
        });
    }
}