# Amer Karim | Significant Figures

The calculator rounds a decimal string directly, without converting it to binary floating point. Exact ties round away from zero. Decimal or scientific spelling preserves trailing zeroes in the mantissa; trailing zeroes in a bare integer are conventionally treated as ambiguous and not counted. For zero, the displayed input count is the number of fractional positions (or 1 without them). Scientific output always shows the requested number of digits. Inputs are limited to 200 mantissa digits, explicit exponent magnitude 1000, and precision from 1 to 30.

- Browser: `python3 -m http.server 8000 --bind 127.0.0.1`, then visit `http://127.0.0.1:8000/`.
- JavaScript: `node cli.mjs 0.0123456 3` (Node.js 18+).
- Python: `python3 sig.py 0.0123456 3`.
- C++: `g++ -std=c++17 -Wall -Wextra -Wpedantic -O2 sig.cpp -o sig`, then `./sig 0.0123456 3`.
- Java: `java Sig.java 0.0123456 3` (JDK 11+).

The output is `OK` followed by the scientific coefficient, exponent, input significant-figure count, and rounded decimal (or compact scientific notation for extreme magnitudes). Invalid input gives `ERROR INVALID_INPUT`. One case per standard-input line is supported.

`python3 verify.py` runs the same string-exact fixtures through all four implementations. The web accepts Arabic-Indic digits as well; command-line arguments use ASCII decimals.
