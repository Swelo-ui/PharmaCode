import { useId } from 'react';
import styles from './SearchLab.module.css';

export function SearchLab() {
    const id = useId();
    return (
        <svg aria-hidden="true" viewBox="0 0 240 190" className="mx-auto w-[156px] sm:w-[204px] shrink-0">
            <defs>
                <linearGradient id={`${id}-glass`} x2="1" y2="1">
                    <stop stopColor="#fff" /><stop offset="1" stopColor="#CBEEFF" />
                </linearGradient>
                <linearGradient id={`${id}-ring`} x2="0.8" y2="1">
                    <stop stopColor="#799BFF" /><stop offset="1" stopColor="#3150CB" />
                </linearGradient>
            </defs>
            <circle cx="112" cy="94" r="83" fill="#E2EBFF" />
            <ellipse cx="124" cy="171" rx="99" ry="7" fill="#CFDAFB" />
            <g strokeLinecap="round" strokeLinejoin="round">
                <path d="M27 55h14m-7-7v14m147-31h18m-9-9v18M10 124h10m-5-5v10" stroke="#6688FC" strokeWidth="3" />
                <g transform="rotate(16 181 121)" stroke="#3857BF" strokeWidth="3">
                    <path d="M170 75v69a12 12 0 0 0 24 0V75Z" fill="white" />
                    <path d="M174 109q8 4 16 0v35a8 8 0 0 1-16 0Z" fill="#FFA747" stroke="none" />
                    <path d="M166 75h32m-28 13h8m-8 9h5" />
                </g>
                <g className={styles.lens}>
                    <path d="m142 122 48 42" stroke="#1A2B6B" strokeWidth="18" />
                    <path d="m161 139 29 25" stroke="#4C6EF5" strokeWidth="22" />
                    <path d="m164 135 25 22" stroke="#91ADFF" strokeWidth="4" />
                    <circle cx="102" cy="85" r="60" fill={`url(#${id}-ring)`} stroke="#1A2B6B" strokeWidth="3" />
                    <circle cx="102" cy="85" r="50" fill={`url(#${id}-glass)`} stroke="#2748A8" strokeWidth="3" />
                    <path d="M55 61q12-22 36-26" fill="none" stroke="#FFFFFF" strokeWidth="5" opacity=".75" />
                    <path d="M91 58v21L71 111q-4 9 7 9h48q11 0 7-9l-20-32V58Z" fill="white" stroke="#1A2B6B" strokeWidth="3" />
                    <path d="M87 58h30" stroke="#1A2B6B" strokeWidth="6" />
                    <path d="M88 94q9-4 16 0t13 0l12 19q1 3-3 3H78q-4 0-3-3Z" fill="#10B981" />
                    <circle cx="95" cy="105" r="4" fill="#B2FFE5" />
                    <circle cx="112" cy="110" r="2" fill="white" />
                    <g className={styles.bubbles} fill="#10B981">
                        <circle cx="103" cy="84" r="4" /><circle cx="100" cy="72" r="2" />
                    </g>
                </g>
            </g>
        </svg>
    );
}
