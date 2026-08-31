const nodes = document.querySelectorAll('#pipeline .node');
let activeStep = 0;

setInterval(() => {
  nodes.forEach((node) => node.classList.remove('active'));
  nodes[activeStep].classList.add('active');
  activeStep = (activeStep + 1) % nodes.length;
}, 900);

const form = document.getElementById('leadForm');
const statusElement = document.getElementById('formStatus');
const submitButton = document.getElementById('submitButton');
const telefoneInput = document.getElementById('telefone');

telefoneInput.addEventListener('input', function (e) {
  let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,5})(\d{0,4})/);
  e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? '-' + x[3] : '');
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;

  submitButton.disabled = true;
  submitButton.textContent = 'Enviando...';
  statusElement.className = 'form-status';
  statusElement.textContent = '';

  const payload = Object.fromEntries(new FormData(form).entries());

  try {
    const response = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok || !data.ok) throw new Error(data.error || 'Falha ao enviar lead.');

    statusElement.textContent = 'Recebido com sucesso! Nossa equipe entrará em contato em breve.';
    statusElement.classList.add('ok');
    form.reset();
  }
  catch (error) {
    statusElement.textContent = error.message || 'Não foi possível enviar agora.';
    statusElement.classList.add('err');
  }
  finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Quero analisar meu fluxo';
  }
});
