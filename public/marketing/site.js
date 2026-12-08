(() => {
  document.documentElement.classList.add('js');
  const menuButton = document.querySelector('[data-menu-toggle]');
  const menu = document.getElementById('site-navigation');
  menuButton?.addEventListener('click', () => {
    const opened = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(opened));
    menu?.toggleAttribute('data-open', opened);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    document
      .querySelectorAll('.nav-products[open]')
      .forEach((item) => item.removeAttribute('open'));
    if (menuButton?.getAttribute('aria-expanded') === 'true') {
      menuButton.setAttribute('aria-expanded', 'false');
      menu?.removeAttribute('data-open');
      menuButton.focus();
    }
  });
  const formatter = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  document.querySelectorAll('[data-calculator]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const total = form.querySelector('[name="total"]').valueAsNumber;
      const count = form.querySelector('[name="count"]').valueAsNumber;
      const output = form.querySelector('output');
      if (!Number.isFinite(total) || total < 0 || !Number.isSafeInteger(count) || count < 1) {
        output.classList.add('error');
        output.textContent =
          'Informe horas a partir de zero e uma quantidade inteira maior que zero.';
        return;
      }
      const mt = form.dataset.calculator === 'mttr';
      const result = mt ? total / count : total * count;
      if (!Number.isFinite(result)) {
        output.textContent = 'Os valores excedem o intervalo de cálculo. Reduza os números.';
        output.classList.add('error');
        return;
      }
      output.classList.remove('error');
      output.textContent =
        formatter.format(result) + (mt ? ' horas de tempo médio' : ' horas-pessoa');
    });
  });
  const checklist = document.querySelector('[data-checklist]');
  if (checklist) {
    checklist.addEventListener('submit', (event) => event.preventDefault());
    checklist.addEventListener('change', () => {
      const complete = [...checklist.querySelectorAll('select')].filter(
        (select) => select.value,
      ).length;
      checklist.querySelector('[data-progress]').textContent = `${complete} de 5 itens preenchidos`;
    });
    checklist.querySelector('[data-export-checklist]').addEventListener('click', () => {
      const rows = [
        ['Equipamento', checklist.elements.equipment.value],
        ['Responsável', checklist.elements.person.value],
        ['Observações', checklist.elements.notes.value],
        ['Item', 'Verificação', 'Resposta'],
      ];
      checklist
        .querySelectorAll('tbody tr')
        .forEach((row) =>
          rows.push([
            row.querySelector('th').textContent,
            row.querySelector('td').textContent,
            row.querySelector('select').value,
          ]),
        );
      const safe = (value) => (/^[\s]*[=+@-]/.test(value) ? "'" + value : value);
      const csv =
        '\uFEFF' +
        rows
          .map((row) =>
            row.map((value) => '"' + safe(String(value)).replaceAll('"', '""') + '"').join(';'),
          )
          .join('\r\n');
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'minhas-respostas-checklist.csv';
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    });
  }
})();
