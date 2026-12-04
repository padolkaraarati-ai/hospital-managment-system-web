const form = document.getElementById('patientForm');
const list = document.getElementById('patientList');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const age = document.getElementById('age').value.trim();
  const disease = document.getElementById('disease').value.trim();

  if (name && age && disease) {
    const li = document.createElement('li');
    li.textContent = ${name}, Age: ${age}, Disease: ${disease};
    list.appendChild(li);

    form.reset();
  } else {
    alert("Please fill all fields.");
  }
});