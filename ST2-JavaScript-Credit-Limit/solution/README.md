# JavaScript credit limit tests

Run `node --test budget.test.mjs` after exporting
the files. All five automated tests should pass.

An inclusive maximum permits usage equal to the limit. The suite checks
ordinary input, the exact upper boundary, the first value above it, a wrong
input type, and a zero-budget edge case.

To view the optional HTML examples, serve the exported folder with
`python3 -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000.
Stop the server with Ctrl+C when finished.
