#!/bin/sh
# Renders settings.js from its template, escaping every value as a JavaScript string literal
# so environment values cannot break out of the string or close the script element.
# Replacement strings follow BusyBox awk semantics (the awk shipped in the nginx image).
set -eu

template=/etc/nginx/spotylight/settings.js.template
output=/etc/nginx/conf.d/settings.js

awk '
function esc(v) {
    gsub(/[\]/, "\\\\\\\\", v)
    gsub(/["]/, "\\\\\"", v)
    gsub(/</, "\\u003c", v)
    gsub(/>/, "\\u003e", v)
    gsub(/\r/, "\\r", v)
    gsub(/\n/, "\\n", v)
    return v
}
{
    line = $0
    out = ""
    while (match(line, /\$\{[A-Z_][A-Z0-9_]*\}/)) {
        name = substr(line, RSTART + 2, RLENGTH - 3)
        out = out substr(line, 1, RSTART - 1) esc(ENVIRON[name])
        line = substr(line, RSTART + RLENGTH)
    }
    print out line
}' "$template" > "$output"
