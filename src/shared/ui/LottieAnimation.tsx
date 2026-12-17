import { useEffect, useRef } from 'react';
import { DotLottie } from '@lottiefiles/dotlottie-web';
import wasmUrl from '@lottiefiles/dotlottie-web/dotlottie-player.wasm?url';

DotLottie.setWasmUrl(wasmUrl);

type Props = {
  src: string;
  aspectRatio?: string;
};

export function LottieAnimation({ src, aspectRatio = '1' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const player = new DotLottie({ canvas, src, loop: true, autoplay: true });
    return () => player.destroy();
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ display: 'block', width: '100%', aspectRatio }}
    />
  );
}
