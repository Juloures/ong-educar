// Interactivity: nav toggle, form validation, modal, toast
document.addEventListener('DOMContentLoaded', function(){
  // year
  const y = new Date().getFullYear();
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = y;

  // Nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('menu');
  if(navToggle && menu){
    navToggle.addEventListener('click', function(){
      const open = menu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    });
  }

  // Simple form validation and toast
  function showToast(msg, timeout=3000){
    const t = document.getElementById('toast');
    if(!t) return;
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(()=> t.classList.remove('show'), timeout);
  }

  document.querySelectorAll('form').forEach(form=>{
    form.addEventListener('submit', function(e){
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(input=>{
        const err = input.parentElement.querySelector('.field-error');
        if(!input.value || (input.type==='email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value))){
          valid = false;
          if(err) err.textContent = 'Preenchimento inválido';
          input.setAttribute('aria-invalid','true');
        } else {
          if(err) err.textContent = '';
          input.removeAttribute('aria-invalid');
        }
      });
      if(valid){
        showToast('Enviado com sucesso');
        // Simula envio — no projeto real integrar com backend
        form.reset();
      } else {
        showToast('Corrija os campos em destaque', 2500);
      }
    });
    form.addEventListener('reset', ()=>{
      form.querySelectorAll('.field-error').forEach(e=>e.textContent='');
    });
  });

  // Modal open for Donate button
  const donate = document.getElementById('donate');
  const modal = document.getElementById('modal');
  const modalClose = document.getElementById('modal-close');
  if(donate && modal){
    donate.addEventListener('click', ()=>{
      modal.setAttribute('aria-hidden','false');
      modal.classList.add('open');
      document.getElementById('modal-content').innerHTML = '<h3>Doação</h3><p>Obrigado! Entre em contato pelo formulário.</p>';
    });
    if(modalClose){
      modalClose.addEventListener('click', ()=>{ modal.setAttribute('aria-hidden','true'); modal.classList.remove('open'); });
    }
    modal.addEventListener('click', (ev)=>{
      if(ev.target === modal){ modal.setAttribute('aria-hidden','true'); modal.classList.remove('open'); }
    });
  }

  // Accessibility: close menu with Escape
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape'){
      if(menu && menu.classList.contains('open')){ menu.classList.remove('open'); navToggle.setAttribute('aria-expanded','false'); }
      if(modal && modal.classList.contains('open')){ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); }
    }
  });
});
