import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import styles from "./LotusBlessing.module.css";

export default function LotusBlessing({ onDismiss }: { onDismiss: () => void }) {
    const ref = useRef<HTMLDialogElement>(null);
    const [ready, setReady] = useState(false);
    useEffect(() => {
        const dialog = ref.current!;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    return (
        <dialog ref={ref} className={styles.card} aria-labelledby="lotus-message" aria-describedby="lotus-dedication"
            onClose={event => { if (!event.currentTarget.open) onDismiss(); }}
            onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
            <div className={styles.content}>
                <button type="button" aria-label="Close blessing" onClick={() => ref.current?.close()}>
                    <X size={18} strokeWidth={1.5} />
                </button>
                <div className={styles.scene} aria-hidden="true" data-ready={ready}>
                    <Image src="/lotus-blessing.webp" alt="" fill sizes="(max-width: 540px) 94vw, 500px"
                        unoptimized loading="eager" onLoad={() => setReady(true)} />
                    {Array.from({ length: 16 }, (_, i) => (
                        <i key={i} style={{ left: `${7 + (i * 37) % 86}%`, bottom: `${15 + (i * 17) % 42}%`,
                            animationDelay: `${i * 140}ms`, animationDuration: `${3 + i % 3}s` }} />
                    ))}
                </div>
                <div className={styles.copy}>
                    <div className={styles.greeting} lang="hi">राधे राधे</div>
                    <p id="lotus-message" lang="hi-Latn">Shri Ji ki kripa se aapki padhai aur bhavishya ujjwal ho 🌸</p>
                    <small id="lotus-dedication" lang="sa-Latn" className="mt-4 block text-sm text-[#f7d69c]">
                        Sarvam Shri Radharani Arpanam
                    </small>
                </div>
            </div>
        </dialog>
    );
}
