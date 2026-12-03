export default function decorate(block) {
  const btn = document.createElement('button');
  btn.classList.add('btn');
  btn.type = 'button';

  const btnP = block.querySelector(':scope > div div:nth-child(2 of div) p:last-child:has(strong)');
  const btnLabel = btnP.textContent;
  btnP.replaceWith(btn);
  btn.textContent = btnLabel;

  const btnGoBack = document.createElement('button');
  btnGoBack.classList.add('btn');
  btnGoBack.type = 'button';

  const btnBackP = block.querySelector(':scope > div div:nth-child(3 of div) p:nth-child(2 of p)');
  const btnBackLabel = btnBackP.textContent;
  btnBackP.replaceWith(btnGoBack);
  btnGoBack.textContent = btnBackLabel;

  if (btn) {
    btn.addEventListener('click', () => {
      block.firstElementChild.classList.add('flip');
    });
  }
  if (btnGoBack) {
    btnGoBack.addEventListener('click', () => {
      block.firstElementChild.classList.remove('flip');
    });
  }
}
