/**
 * Normalizes tile rows: media cell (image, icon or none), front text
 * (title, overline, hyperlink, flip CTA) and back (description, link, go back).
 * @param {Element} block The toggle-card block
 */
function decorateTile(block) {
  [...block.children].forEach((row) => {
    let media = row.firstElementChild;
    if (!media) return;
    const hasVisual = media.querySelector('picture, img, .icon');
    if (!hasVisual) {
      // empty media cell is reused; if the author omitted it, add one so the
      // front/back positional selectors still match
      if (media.textContent.trim()) {
        media = document.createElement('div');
        row.prepend(media);
      }
      row.classList.add('tile-no-media');
    } else if (!media.querySelector('picture, img')) {
      row.classList.add('tile-icon');
    }
    media.classList.add('tile-media');

    const front = media.nextElementSibling;
    if (!front) return;
    const back = front.nextElementSibling;

    const ps = [...front.querySelectorAll(':scope > p')];
    const link = front.querySelector('a[href]');
    const linkP = link?.closest('p');
    const title = ps.find((p) => p !== linkP && p.firstElementChild?.matches('strong'));
    const overline = ps.find((p) => p !== linkP && p.firstElementChild?.matches('em'));
    const cta = ps.length > 1 ? ps[ps.length - 1] : null;
    title?.classList.add('tile-title');
    overline?.classList.add('tile-overline');
    ps.filter((p) => ![title, overline, linkP, cta].includes(p))
      .forEach((p) => p.classList.add('tile-description'));

    if (link && linkP) {
      link.classList.remove('button', 'primary', 'secondary', 'accent');
      link.classList.add('tile-link');
      linkP.className = 'tile-link-wrapper';
      // link must not be the last paragraph, or it is turned into the flip button
      if (cta && cta !== linkP) cta.before(linkP);

      if (back) {
        const backLinkP = linkP.cloneNode(true);
        const goBack = back.querySelector(':scope > p:last-child');
        if (goBack && goBack !== back.firstElementChild) goBack.before(backLinkP);
        else back.append(backLinkP);
      }
    }
  });
}

export default async function decorate(block) {
  if (block.classList.contains('tile')) decorateTile(block);

  const link = block.querySelector(':scope > div > div:nth-child(1) > p > a')?.href;

  if (link) {
    const cardJson = await fetch(link);
    const cardsData = await cardJson.json();

    block.firstElementChild.remove();

    const cardsHTML = cardsData.map((data) => `
            <div>
              <div>
                <picture><img loading='lazy' alt='${data.image.alt}' src='${data.image.src}' width='${data.image.width}' height='${data.image.height}'></picture>
              </div>
              <div>
                <p><strong>${data.front.title}</strong></p>
                <p><em>${data.front.tag}</em></p>
                <p>${data.front.description}</p>
                <p><strong>${data.front.ctaLabel}</strong></p>
              </div>
              <div>
                <p>${data.back.description}</p>
                <p><strong>${data.back.ctaLabel}</strong></p>
              </div>
            </div>`).join(' ');

    block.insertAdjacentHTML('beforeend', cardsHTML);
  }

  const ctas = block.querySelectorAll(
    ':scope > div div:nth-child(2 of div) p:last-child:has(strong)',
  );
  ctas.forEach((cta) => {
    const btn = document.createElement('button');
    btn.classList.add('btn', 'btn-flip');
    btn.type = 'button';
    const btnLabel = cta.textContent;
    cta.replaceWith(btn);
    btn.textContent = btnLabel;
  });

  const backButtons = block.querySelectorAll(
    ':scope > div div:nth-child(3 of div) p:last-child:has(strong)',
  );
  backButtons.forEach((backButton) => {
    const btnGoBack = document.createElement('button');
    btnGoBack.classList.add('btn', 'btn-back');
    btnGoBack.type = 'button';

    const btnBackLabel = backButton.textContent;
    backButton.replaceWith(btnGoBack);
    btnGoBack.textContent = btnBackLabel;
    // btnGoBack.addEventListener('click', () => {
    //   btnGoBack.closest('.card').classList.remove('flip');
    // });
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
    if (e.target.matches('.btn-flip')) {
      e.target.closest('.card').classList.add('flip');
    }
    if (e.target.matches('.btn-back')) {
      if (e.target.matches('.btn-back')) {
        e.target.closest('.card').classList.remove('flip');
      }
    }
  });
}
