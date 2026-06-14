function checkStatus() {
  const order = document.getElementById('order').value;

  if (!order) {
    document.getElementById('result').innerText = 'Digite um número válido';
    return;
  }

  document.getElementById('result').innerText =
    'Status: Em reparo / Pronto / Aguardando retirada';
}

function enviarOrcamento(event) {
  event.preventDefault();

  const nome = document.getElementById('nome').value;
  const telefone = document.getElementById('telefone').value;
  const equipamento = document.getElementById('equipamento').value;
  const problema = document.getElementById('problema').value;

  const mensagem = `Olá, gostaria de um orçamento:%0A
Nome: ${nome}%0A
Telefone: ${telefone}%0A
Equipamento: ${equipamento}%0A
Problema: ${problema}`;

  const numero = '5511999999999'; // seu número aqui

  window.open(`https://wa.me/${numero}?text=${mensagem}`, '_blank');
}

function revealOnScroll() {
  const elements = document.querySelectorAll('.reveal');

  elements.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 50) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// MENU HAMBÚRGUER
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");
const navbar = document.getElementById("navbar");

if (hamburger && menu) {
  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("open");
    menu.classList.toggle("open");
  });

  // fecha o menu ao clicar em um link
  document.querySelectorAll("#menu a").forEach((link) => {
    link.addEventListener("click", function () {
      hamburger.classList.remove("open");
      menu.classList.remove("open");
    });
  });
}

// EFEITO DO MENU AO ROLAR
window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    navbar.classList.add("active");
  } else {
    navbar.classList.remove("active");
  }
});

