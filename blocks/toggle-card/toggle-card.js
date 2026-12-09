export default function decorate(block) {
  const ctas = block.querySelectorAll(
    ':scope > div div:nth-child(2 of div) p:last-child:has(strong)',
  );
  ctas.forEach((cta) => {
    const btn = document.createElement('button');
    btn.classList.add('btn');
    btn.type = 'button';
    const btnLabel = cta.textContent;
    cta.replaceWith(btn);
    btn.textContent = btnLabel;
  });

  const backButtons = block.querySelectorAll(
    ':scope > div div:nth-child(3 of div) p:nth-child(2 of p)',
  );
  backButtons.forEach((backButton) => {
    const btnGoBack = document.createElement('button');
    btnGoBack.classList.add('btn');
    btnGoBack.type = 'button';

    const btnBackLabel = backButton.textContent;
    backButton.replaceWith(btnGoBack);
    btnGoBack.textContent = btnBackLabel;
    if (btnGoBack) {
      btnGoBack.addEventListener('click', () => {
        block.firstElementChild.classList.remove('flip');
      });
    }
  });

  const listCardsEl = document.createElement('ul');
  const cardsDiv = block.querySelectorAll(':scope > div');

  block.insertAdjacentElement('afterbegin', listCardsEl);

  cardsDiv.forEach(() => {
    const cardEl = document.createElement('li');
    cardEl.classList.add('card');
    listCardsEl.insertAdjacentElement('afterbegin', cardEl);
  });

  const listCard = block.querySelector(':scope > ul');
  const cards = block.querySelectorAll(':scope > ul > li');
  cards.forEach((card, i) => {
    card.insertAdjacentElement('afterbegin', cardsDiv[i]);
  });
  listCard.addEventListener('click', (e) => {
    if (e.target.matches('.btn')) {
      e.target.parentElement.parentElement.parentElement.classList.add('flip');
    }
  });
}
