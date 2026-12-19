'use strict';
// おためしの回答は保存・送信しない。
const rounds = [
  { price: '430', prompt: 'おつりが硬貨１枚になるのは、\nいくら出したとき？',
    labels: ['500円', '530円'], best: 1,
    reason: '530円なら100円玉１枚。500円なら70円で、最少でも３枚です。' },
  { price: '1,200', prompt: '安く買えるクーポンは、\nどっち？',
    labels: ['20%引き', '200円引き'], best: 0,
    reason: '20%引きなら240円引きで960円。200円引きより40円お得！' }
];
const get = id => document.getElementById(id);
const buttons = [...get('choices').querySelectorAll('button')];
const next = document.querySelector('.next');
let index = 0;
get('choices').hidden = false;
buttons.forEach((button, i) => button.addEventListener('click', () => {
  const round = rounds[index];
  if (!next.hidden) return;
  buttons.forEach((item, j) => {
    item.disabled = true;
    item.classList.toggle('best', round.best === j);
  });
  get('answer').textContent = (i === round.best ? '正解！ ' : 'おしい！ ') + round.reason;
  next.textContent = index ? 'もう一度遊ぶ ↺' : '次はクーポンに挑戦 →';
  next.hidden = false;
  next.focus({ preventScroll: true });
}));
next.addEventListener('click', () => {
  index = (index + 1) % rounds.length;
  const round = rounds[index];
  get('price').firstChild.textContent = round.price;
  get('puzzle').textContent = round.prompt;
  get('number').textContent = '0' + (index + 1) + ' / 02';
  get('answer').textContent = '';
  next.hidden = true;
  buttons.forEach((button, i) => {
    button.disabled = false;
    button.classList.remove('best');
    button.textContent = round.labels[i];
  });
  buttons[0].focus({ preventScroll: true });
});
