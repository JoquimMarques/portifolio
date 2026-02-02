// Aguardar o DOM estar carregado
document.addEventListener('DOMContentLoaded', function() {
  const toggleButton = document.getElementById('toggleButton');
  const hiddenProjects = document.querySelectorAll('.project-card.hidden');

  let isLowerVisible = false;

  console.log('Elementos encontrados:', {
    toggleButton: !!toggleButton,
    hiddenProjects: hiddenProjects.length,
    projects: Array.from(hiddenProjects).map(p => p.querySelector('h3')?.textContent)
  });

  if (toggleButton && hiddenProjects.length > 0) {
    toggleButton.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Botão clicado! Estado atual:', isLowerVisible);
      
      // Alternar visibilidade dos projetos
      hiddenProjects.forEach(project => {
        if (isLowerVisible) {
          project.classList.add('hidden');
          console.log('Projeto ocultado:', project.querySelector('h3')?.textContent);
        } else {
          project.classList.remove('hidden');
          console.log('Projeto mostrado:', project.querySelector('h3')?.textContent);
        }
      });
      
      // Inverter o estado
      isLowerVisible = !isLowerVisible;
      
      // Atualizar o texto e ícone do botão
      const buttonText = toggleButton.querySelector('.button-text');
      const buttonIcon = toggleButton.querySelector('i');
      
      if (buttonText && buttonIcon) {
        if (isLowerVisible) {
          buttonText.textContent = 'Ver Menos Projetos';
          buttonIcon.style.transform = 'rotate(180deg)';
          toggleButton.setAttribute('aria-expanded', 'true');
          console.log('Botão alterado para: Ver Menos Projetos');
        } else {
          buttonText.textContent = 'Ver Mais Projetos';
          buttonIcon.style.transform = 'rotate(0deg)';
          toggleButton.setAttribute('aria-expanded', 'false');
          console.log('Botão alterado para: Ver Mais Projetos');
        }
      } else {
        console.error('Elementos do botão não encontrados:', {
          buttonText: !!buttonText,
          buttonIcon: !!buttonIcon
        });
      }
    });
  } else {
    console.error('Elementos não encontrados:', {
      toggleButton: !!toggleButton,
      hiddenProjects: hiddenProjects.length
    });
  }
});


