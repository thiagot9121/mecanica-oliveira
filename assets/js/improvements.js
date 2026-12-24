const serviceForm = document.querySelector('#service-form');
const preview = document.querySelector('#message-preview');
const preparedMessage = document.querySelector('#prepared-message');
const copyStatus = document.querySelector('#copy-status');

serviceForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const service = document.querySelector('#service-type').value;
  const problem = document.querySelector('#problem-description').value.trim();
  const equipment = document.querySelector('#equipment-description').value.trim();
  const message = `Olá, Mecânica Oliveira.\n\nServiço: ${service}\nProblema: ${problem || 'Gostaria de apresentar o problema para avaliação.'}\nPeça/equipamento: ${equipment || 'Ainda vou informar na conversa.'}`;
  preparedMessage.textContent = message;
  preview.hidden = false;
  const whatsappMessage = document.querySelector('#whatsapp-message');
  if (whatsappMessage) {
    whatsappMessage.href = `https://wa.me/5511999019000?text=${encodeURIComponent(message)}`;
  }
  preview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

document.querySelector('#copy-message')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(preparedMessage.textContent);
    copyStatus.textContent = 'Mensagem copiada.';
  } catch (error) {
    const area = document.createElement('textarea');
    area.value = preparedMessage.textContent;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      copyStatus.textContent = 'Mensagem copiada.';
    } catch (fallbackError) {
      copyStatus.textContent = 'Selecione o texto da mensagem para copiar.';
    }
    area.remove();
  }
});

document.querySelectorAll('.accordion button').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('article');
    const isOpen = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  });
});

const lightbox = document.querySelector('#lightbox');
const lightboxPlaceholder = document.querySelector('#lightbox-placeholder');
const lightboxCaption = document.querySelector('#lightbox-caption');
const triggers = [...document.querySelectorAll('.gallery-trigger')];
let currentImage = 0;

function showLightbox(index) {
  currentImage = (index + triggers.length) % triggers.length;
  const trigger = triggers[currentImage];
  const label = trigger.querySelector('.photo-placeholder span').textContent;
  lightboxPlaceholder.innerHTML = `<span>${label}</span>`;
  lightboxCaption.textContent = `${label} — fotografia real a ser inserida`;
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  lightbox.querySelector('.lightbox-close').focus();
}

triggers.forEach((trigger, index) => trigger.addEventListener('click', () => showLightbox(index)));

document.querySelector('.lightbox-close')?.addEventListener('click', () => {
  lightbox.hidden = true;
  document.body.style.overflow = '';
  triggers[currentImage].focus();
});
document.querySelector('.lightbox-prev')?.addEventListener('click', () => showLightbox(currentImage - 1));
document.querySelector('.lightbox-next')?.addEventListener('click', () => showLightbox(currentImage + 1));

document.addEventListener('keydown', (event) => {
  if (lightbox?.hidden) return;
  if (event.key === 'Escape') {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }
  if (event.key === 'ArrowLeft') showLightbox(currentImage - 1);
  if (event.key === 'ArrowRight') showLightbox(currentImage + 1);
});

// Jornada visual do conteúdo
const mainContent = document.querySelector('main');
const problemsSection = document.querySelector('#problemas');
const preContactSection = document.querySelector('#pre-atendimento');
const faqSection = document.querySelector('#faq');
const contactSection = document.querySelector('#contato');

if (mainContent && problemsSection && preContactSection && faqSection && contactSection) {
  mainContent.append(problemsSection, preContactSection, faqSection, contactSection);
}
