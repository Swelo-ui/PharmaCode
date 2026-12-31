export function createGesture() {
    let taps: number[] = [];
    return (now: number) => {
        taps = taps.filter(time => now - time <= 3000);
        taps.push(now);
        if (taps.length < 5) return false;
        taps = [];
        return true;
    };
}
