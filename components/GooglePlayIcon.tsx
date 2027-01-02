export function GooglePlayIcon({ className = "w-5 h-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <path
                fill="#4285F4"
                d="M3.61 1.814L13.793 12 3.61 22.186a1.77 1.77 0 0 1-.46-1.2V3.014c0-.465.174-.888.46-1.2z"
            />
            <path
                fill="#34A853"
                d="M17.246 8.547L13.793 12l3.453 3.453 3.896-2.226c.76-.435.76-1.519 0-1.954l-3.896-2.726z"
            />
            <path
                fill="#FBBC05"
                d="M3.61 22.186L13.793 12l3.453 3.453-12.165 6.95c-.552.315-1.153.26-1.471-.217z"
            />
            <path
                fill="#EA4335"
                d="M17.246 8.547L5.081 1.597c-.552-.315-1.153-.26-1.471.217L13.793 12l3.453-3.453z"
            />
        </svg>
    );
}
