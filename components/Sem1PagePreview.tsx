import { useEffect, useRef } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";

export function Sem1PagePreview({ doc, number }: { doc: PDFDocumentProxy; number: number }) {
    const ref = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        let cancelled = false;
        let task: RenderTask | undefined;
        void doc.getPage(number).then(page => {
            const canvas = ref.current;
            const canvasContext = canvas?.getContext("2d");
            if (!canvas || !canvasContext || cancelled) return;
            const base = page.getViewport({ scale: 1 });
            const viewport = page.getViewport({ scale: Math.min(120 / base.width, 168 / base.height) });
            canvas.width = Math.ceil(viewport.width);
            canvas.height = Math.ceil(viewport.height);
            task = page.render({ canvasContext, viewport });
            return task.promise;
        }).catch(() => { /* The numbered navigation button still works without an image. */ });
        return () => {
            cancelled = true;
            task?.cancel();
        };
    }, [doc, number]);
    return <canvas ref={ref} aria-hidden="true" className="mx-auto h-16 w-full object-contain" />;
}
