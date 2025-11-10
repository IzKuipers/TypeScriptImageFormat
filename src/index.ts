import { bigintsToVariableBuffer, merge } from "./merge";
import { Parser } from "./parser";

async function Main() {
  const pixels = await Parser.ImageParser.FromPath("./web2a host.png");

  const result = [];

  for (const pixel of pixels) {
    const arr = Object.values(pixel);
    const { r, g, b, a } = pixel;
    const merged = merge(arr);

    console.log(`rgba(${r}, ${g}, ${b}, ${a / 255}) --> ${merged}`);

    result.push(merged);
  }

  ``
  const buf = bigintsToVariableBuffer(result);

  console.log(buf);
}

Main();
