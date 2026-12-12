import {roundSignificant} from './core.mjs';
const form=document.querySelector('form');
const element=id=>document.getElementById(id);
const ascii=text=>text.trim().replace(/[\u0660-\u0669\u06f0-\u06f9]/g,
  digit=>String(digit.charCodeAt(0)&15)).replaceAll('\u066b','.').replaceAll('\u2212','-');
function update() {
  try {
    const p=ascii(element('precision').value);
    if (!/^[0-9]{1,2}$/.test(p)) throw new RangeError('INVALID_INPUT');
    const [coefficient,exponent,count,rounded]=roundSignificant(ascii(element('value').value),Number(p));
    element('rounded').textContent=rounded;
    const power=document.createElement('sup'); power.textContent=exponent;
    element('scientific').replaceChildren(`${coefficient} × 10`,power);
    element('count').textContent=String(count);
    element('error').hidden=true;
    element('results').hidden=false;
  } catch (error) {
    if (error.message!=='INVALID_INPUT') throw error;
    element('error').textContent=form.dataset.invalid;
    element('error').hidden=false;
    element('results').hidden=true;
  }
}
form.addEventListener('submit',event=>{event.preventDefault();update();});
update();
