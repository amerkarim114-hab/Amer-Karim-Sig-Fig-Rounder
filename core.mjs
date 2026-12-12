const NUMBER = /^([+-]?)([0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE]([+-]?[0-9]{1,4}))?$/;

export function roundSignificant(input, precision) {
  if (!Number.isInteger(precision) || precision < 1 || precision > 30 || input.length > 260) throw new RangeError('INVALID_INPUT');
  const match = NUMBER.exec(input);
  if (!match || match[0] !== input) throw new RangeError('INVALID_INPUT');
  const [, sign, mantissa, explicit = '0'] = match;
  const offset = Number(explicit);
  if (Math.abs(offset) > 1000) throw new RangeError('INVALID_INPUT');
  const [whole, fraction = ''] = mantissa.split('.');
  const combined = whole + fraction;
  if (combined.length > 200) throw new RangeError('INVALID_INPUT');
  const lead = combined.search(/[1-9]/);
  if (lead < 0) {
    const scientific = precision === 1 ? '0' : `0.${'0'.repeat(precision-1)}`;
    return [scientific, '0', Math.max(1,fraction.length), scientific];
  }
  const significant = combined.slice(lead);
  const count = mantissa.includes('.') || match[3] !== undefined ? significant.length : significant.replace(/0+$/,'').length;
  let exponent = offset + whole.length - lead - 1;
  let rounded = significant.slice(0,precision).padEnd(precision,'0').split('');
  if ('56789'.includes(significant[precision] ?? '-')) {
    let index = precision - 1;
    while (index >= 0 && rounded[index] === '9') rounded[index--] = '0';
    if (index < 0) { rounded[0] = '1'; exponent++; }
    else rounded[index] = String(Number(rounded[index]) + 1);
  }
  rounded = rounded.join('');
  const negative = sign === '-' ? '-' : '';
  const coefficient = negative + rounded[0] + (precision > 1 ? '.'+rounded.slice(1) : '');
  const point = exponent + 1;
  let decimal;
  if (point <= -80 || point > 80) decimal = `${coefficient}e${exponent}`;
  else if (point <= 0) decimal = `${negative}0.${'0'.repeat(-point)}${rounded}`;
  else if (point >= precision) decimal = negative + rounded.padEnd(point,'0');
  else decimal = negative + rounded.slice(0,point) + '.' + rounded.slice(point);
  return [coefficient, String(exponent), count, decimal];
}
