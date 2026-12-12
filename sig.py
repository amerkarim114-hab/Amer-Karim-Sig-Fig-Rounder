"""Round the student's original decimal string, without binary floating point."""
import re
import sys

NUMBER = re.compile(r'([+-]?)([0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE]([+-]?[0-9]{1,4}))?')


def round_significant(value, precision):
    if not 1 <= precision <= 30 or len(value) > 260:
        raise ValueError('INVALID_INPUT')
    match = NUMBER.fullmatch(value)
    if not match:
        raise ValueError('INVALID_INPUT')
    sign, mantissa, explicit = match.groups()
    whole, _, fraction = mantissa.partition('.')
    combined = whole + fraction
    offset = int(explicit or '0')
    if abs(offset) > 1000 or len(combined) > 200:
        raise ValueError('INVALID_INPUT')
    significant = combined.lstrip('0')
    if not significant:
        coefficient = '0' if precision == 1 else '0.' + '0'*(precision-1)
        return coefficient, 0, max(1,len(fraction)), coefficient
    exponent = offset + len(whole) - (len(combined)-len(significant)) - 1
    count = len(significant if '.' in mantissa or explicit is not None else significant.rstrip('0'))
    rounded = significant[:precision].ljust(precision,'0')
    if len(significant) > precision and significant[precision] >= '5':
        rounded = str(int(rounded) + 1)
        if len(rounded) > precision:
            rounded = rounded[:-1]
            exponent += 1
    negative = '-' if sign == '-' else ''
    coefficient = negative + rounded[0] + ('.'+rounded[1:] if precision > 1 else '')
    point = exponent + 1
    if point <= -80 or point > 80:
        decimal = f'{coefficient}e{exponent}'
    elif point <= 0:
        decimal = negative + '0.' + '0'*(-point) + rounded
    elif point >= precision:
        decimal = negative + rounded.ljust(point,'0')
    else:
        decimal = negative + rounded[:point] + '.' + rounded[point:]
    return coefficient, exponent, count, decimal


def run_line(line):
    fields = line.split()
    try:
        if len(fields) != 2 or not re.fullmatch(r'[0-9]{1,2}',fields[1]):
            raise ValueError('INVALID_INPUT')
        print('OK',*round_significant(fields[0],int(fields[1])))
    except ValueError as error:
        print('ERROR',error)


if __name__ == '__main__':
    for row in ([' '.join(sys.argv[1:])] if len(sys.argv) > 1 else sys.stdin):
        if row.strip():
            run_line(row)
