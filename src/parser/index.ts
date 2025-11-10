import { Canvas, CanvasRenderingContext2D, Image } from "canvas";
import { readFile } from "fs/promises";
import { Pixel } from "../types/pixel";

export namespace Parser {
  export namespace ImageParser {
    export async function FromBuffer(buf: Buffer): Promise<Pixel[]> {
      const canvas = new Canvas(0, 0, "image");
      const ctx = canvas.getContext("2d");
      const image = new Image();
      const result: Pixel[] = [];

      return new Promise<Pixel[]>((r) => {
        image.onload = () => {
          canvas.width = image.width;
          canvas.height = image.height;

          ctx.drawImage(image, 0, 0);

          r(result);
        };

        image.src = buf;

        result.push(...CanvasToPixelData(canvas, ctx));
        r(result)
      });
    }

    export async function FromPath(filePath: string) {
      const realPath = filePath;
      const content = await readFile(realPath);

      return await FromBuffer(content);
    }

    export function CanvasToPixelData(
      canvas: Canvas,
      ctx: CanvasRenderingContext2D
    ): Pixel[] {
      const result = [];
      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < data.length; i += 4) {
        const pixel: Pixel = {
          r: data[i],
          g: data[i + 1],
          b: data[i + 2],
          a: data[i + 3],
        };

        result.push(pixel);
      }

      return result;
    }
  }
}
