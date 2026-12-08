# JavaScript credit limit tests

Export the files from the site IDE and run `node --test budget.test.mjs` with Node 22 or newer. The suite runs
without npm packages or a network connection.

The function accepts nonnegative safe integers. The number of used credits
may equal the limit. In that case zero remain. Exceeding the limit raises
RangeError. Inputs like the string `"4"` raise TypeError.

Record the single failing starter test. Update the guard, rerun the suite,
and then add another case for a zero limit with zero credits used.

To view the optional HTML examples, serve the exported folder with
`python3 -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000.
Stop the server with Ctrl+C when finished.
