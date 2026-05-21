document.addEventListener('DOMContentLoaded', () => {
    const sendBtn = document.getElementById('sendBtn');
    const mural = document.getElementById('mural');
    const userImage = document.getElementById('userImage');

    sendBtn.addEventListener('click', () => {
        const name = document.getElementById('userName').value || "Anónimo";
        const msg = document.getElementById('userMessage').value;
        const color = document.getElementById('noteColor').value;
        const file = userImage.files[0];

        if (!msg) return alert("Escribe un mensaje");

        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => createNote(name, msg, color, e.target.result);
            reader.readAsDataURL(file);
        } else {
            createNote(name, msg, color, null);
        }
    });

    function createNote(name, msg, color, imgSrc) {
        const note = document.createElement('div');
        note.classList.add('note');
        note.style.borderTop = `6px solid ${color}`;

        // El botón eliminar solo existe en esta sesión
        let imageHTML = imgSrc ? `<img src="${imgSrc}">` : '';
        
        note.innerHTML = `
            <button class="delete-btn" onclick="this.parentElement.remove()">×</button>
            ${imageHTML}
            <div class="note-content">
                <h4 style="color: ${color}">De: ${name}</h4>
                <p>${msg}</p>
            </div>
        `;

        mural.prepend(note);
        resetForm();
    }

    function resetForm() {
        document.getElementById('userName').value = "";
        document.getElementById('userMessage').value = "";
        userImage.value = "";
    }
});