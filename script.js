const WHATSAPP_MESSAGE = 'Olá! Gostaria de fazer um orçamento para restaurar os faróis.';
// Opcional: preencha somente com DDI + DDD + número, sem espaços ou símbolos, para abrir diretamente a conversa da empresa.
// Exemplo: const WHATSAPP_NUMBER = '5541999999999';
const WHATSAPP_NUMBER = '';

const whatsappUrl = () => {
  const number = WHATSAPP_NUMBER.replace(/\D/g, '');
  const base = number ? `https://wa.me/${number}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
};

document.querySelectorAll('[data-whatsapp]').forEach((link) => {
  link.href = whatsappUrl();
});

document.getElementById('year').textContent = String(new Date().getFullYear());

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  navigation.classList.toggle('is-open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menu');
    navigation.classList.remove('is-open');
  });
});
