const participants = [];
// Mengeset elemen-elemen yang dibutuhkan dari DOM
const form = document.getElementById('registration-form'); 
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');       
const levelSelect = document.getElementById('level');     
const waCheckbox = document.getElementById('join-wa');     
const participantsList = document.getElementById('participants-list');
const errorElement = document.getElementById('error-message');
const successElement = document.getElementById('success-message');

// Fungsi untuk merender daftar peserta yang sudah terdaftar
function renderParticipants() {
    participantsList.innerHTML = '';
    
    participants.forEach(participant => {
        const li = document.createElement('li');
        li.textContent = `${participant.name} - ${participant.level} (${participant.email})`;
        participantsList.appendChild(li);
    });
}
// Event listener untuk menangani submit form
form.addEventListener('submit', function(event) {
    event.preventDefault();
    
// Mengambil nilai dari input form dan melakukan trim untuk menghapus spasi yang tidak perlu
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const level = levelSelect.value;
    const wa = waCheckbox.checked;
    
    if (!name || !email || !level) {
        errorElement.textContent = 'Please fill in all fields.';
        successElement.textContent = '';
        return;
    }
    
    // Validasi format email sederhana
    if (!email.includes("@")) {
        errorElement.textContent = "Please enter a valid email address.";
        successElement.textContent = "";
        return;
    }
    
// Jika validasi berhasil, tambahkan peserta ke dalam array dan render daftar peserta
    errorElement.textContent = "";
    

    participants.push({ name, email, level, wa });
    

    renderParticipants();
    

    form.reset();
    successElement.textContent = "Registration submitted successfully!";
// Menghapus pesan sukses setelah 3 detik

    setTimeout(() => {
        successElement.textContent = "";
    }, 3000);
});