import {createInterface} from 'node:readline';
import {roundSignificant} from './core.mjs';
const args=process.argv.slice(2);
for await (const line of (args.length ? [args.join(' ')] : createInterface({input:process.stdin}))) {
  if (!line.trim()) continue;
  const fields=line.trim().split(/\s+/);
  try {
    if (fields.length!==2 || !/^[0-9]{1,2}$/.test(fields[1])) throw new RangeError('INVALID_INPUT');
    console.log('OK',...roundSignificant(fields[0],Number(fields[1])));
  } catch (error) { console.log('ERROR',error.message); }
}
