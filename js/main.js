const database = [];

const form      = document.querySelector('.js-payment-form');
const inputNum  = document.querySelector('.js-card-number');
const inputName = document.querySelector('.js-card-holder');
const inputExp  = document.querySelector('.js-exp-date');
const inputCvc  = document.querySelector('.js-cvc');
const output    = document.querySelector('.js-database-output');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const number = inputNum.value.trim();
  const name   = inputName.value.trim();
  const exp    = inputExp.value.trim();
  const cvc    = inputCvc.value.trim();

  database.push({
    number: number,
    name:   name,
    exp:    exp,
    cvc:    cvc
  });

  showDatabase();

  inputName.value = "";
  inputNum.value  = "";
  inputExp.value  = "";
  inputCvc.value  = "";
});

function showDatabase() {
  output.innerHTML = '';

  for (let i = 0; i < database.length; i++) {
    const r = database[i];

    const elList = document.createElement('ul');
    const elNum  = document.createElement('li');
    const elName = document.createElement('li');
    const elExp  = document.createElement('li');
    const elCvc  = document.createElement('li');


    elNum.textContent = 'NUMBER: ' + r.number;
    elName.textContent = 'NAME: ' + r.name;
    elExp.textContent = 'EXP: ' + r.exp;
    elCvc.textContent = 'CVC: ' + r.cvc;

    elList.appendChild(elNum);
    elList.appendChild(elName);
    elList.appendChild(elExp);
    elList.appendChild(elCvc);
    output.appendChild(elList);
  }
}