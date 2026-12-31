'use strict';
// その場で遊べる3台。操作は保存も送信もしない。
const cars = [
  { plate: '2 35', digits: [2, 3, 5], color: '#ffd23f', ink: '#17201c', body: '#7fbfa6', gain: 100, answer: '2＋3＋5＝10' },
  { plate: '12-34', digits: [1, 2, 3, 4], color: '#ffffff', ink: '#00704a', body: '#e0523f', gain: 300, answer: '1＋2＋3＋4＝10' },
  { plate: '88-64', digits: [8, 8, 6, 4], color: '#00704a', ink: '#ffffff', body: '#f1e2cc', gain: 800, answer: '8−8＋6＋4＝10' }
];
const signs = ['＋', '−', '×', '÷'];
const get = id => document.getElementById(id);
const say = text => { get('say').textContent = text; };
let index = 0, terms, picked, sign, busy = false, distance = 0;

const divisor = (a, b) => b ? divisor(b, a % b) : Math.abs(a) || 1;
function make(top, bottom) {
  const d = divisor(top, bottom) * (bottom < 0 ? -1 : 1);
  return { top: top / d, bottom: bottom / d };
}
const combine = {
  '＋': (a, b) => make(a.top * b.bottom + b.top * a.bottom, a.bottom * b.bottom),
  '−': (a, b) => make(a.top * b.bottom - b.top * a.bottom, a.bottom * b.bottom),
  '×': (a, b) => make(a.top * b.top, a.bottom * b.bottom),
  '÷': (a, b) => b.top === 0 ? null : make(a.top * b.bottom, a.bottom * b.top)
};
const show = n => String(n.top).replace('-', '−') + (n.bottom === 1 ? '' : '/' + n.bottom);

function button(text, pressed, on) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = text;
  if (on !== undefined) b.setAttribute('aria-pressed', on);
  b.addEventListener('click', pressed);
  return b;
}
function draw() {
  get('tiles').replaceChildren(...terms.map((n, i) => button(show(n), () => tapNumber(i), i === picked)));
  get('ops').replaceChildren(...signs.map(s => {
    const b = button(s, () => tapSign(s), s === sign);
    b.setAttribute('aria-label', { '＋': '足す', '−': '引く', '×': '掛ける', '÷': '割る' }[s]);
    return b;
  }));
}
function load(keepText) {
  const car = cars[index];
  terms = car.digits.map(n => make(n, 1));
  picked = -1;
  sign = '';
  get('number').textContent = car.plate;
  get('number').setAttribute('fill', car.ink);
  get('plate').setAttribute('fill', car.color);
  get('body').setAttribute('fill', car.body);
  if (!keepText) say('数字→記号→数字の順に押そう');
  draw();
}
function tapSign(s) {
  if (busy) return;
  if (picked < 0) return say('先に数字を1つ選びます');
  sign = s;
  draw();
}
function tapNumber(i) {
  if (busy) return;
  if (picked < 0 || !sign || picked === i) {
    picked = picked === i && !sign ? -1 : i;
    if (picked === i) sign = picked < 0 ? '' : sign;
    return draw();
  }
  const made = combine[sign](terms[picked], terms[i]);
  if (!made) return say('0では割れません');
  terms[i] = made;
  terms.splice(picked, 1);
  picked = terms.indexOf(made);
  sign = '';
  draw();
  if (terms.length > 1) return;
  if (made.top === 10 && made.bottom === 1) return pass();
  say(show(made) + 'になりました。10になる組み合わせは？');
  busy = true;
  setTimeout(() => { busy = false; load(true); }, 1100);
}
function pass() {
  busy = true;
  distance += cars[index].gain;
  say('追い抜いた！　＋' + cars[index].gain + 'm（合計 ' + distance.toLocaleString() + 'm）');
  get('car').classList.add('gone');
  setTimeout(() => {
    index = (index + 1) % cars.length;
    load(true);
    get('car').classList.remove('gone');
    busy = false;
  }, 1300);
}
get('reset').addEventListener('click', () => { if (!busy) load(); });
get('answer').addEventListener('click', () => { if (!busy) say('答えの例　' + cars[index].answer); });
document.querySelector('#demo .tools').hidden = false;
load();
