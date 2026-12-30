#!/usr/bin/env python3
"""Reverse the lines of a file, byte for byte.

Only LF (0x0A) ends a line; every other byte, CR included, belongs to
its line and is written back exactly where it was. A trailing LF ends
the last line and leaves no empty line after it; a last line without
an LF still gets one in the answer. An empty file gives an empty
answer, which is still written. Working on raw bytes keeps every
character, BOM and control byte untouched.
"""
import os


def reverse_lines(data: bytes) -> bytes:
    if not data:
        return b""
    lines = data.split(b"\n")
    if data.endswith(b"\n"):
        lines = lines[:-1]  # final LF ends the last line, none after it
    lines.reverse()
    return b"\n".join(lines) + b"\n"


def main() -> None:
    in_dir = os.environ.get("MAKEFUN_INPUT_DIR", "/input")
    out_dir = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")
    name = next(n for n in sorted(os.listdir(in_dir)) if n.endswith(".in"))
    with open(os.path.join(in_dir, name), "rb") as fh:
        data = fh.read()
    os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, name[:-3] + ".out"), "wb") as fh:
        fh.write(reverse_lines(data))


if __name__ == "__main__":
    main()

# Revision 2026-12-30: re-ran on all sixteen kit examples, byte-identical.
