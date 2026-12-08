export function formatDate(date: Date): string {
    return date.toISOString().slice(0, 10);
}

export function capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

export function truncate(text: string, maxLength: number): string {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
}

export function isBlank(text: string): boolean {
    return text.trim().length === 0;
}

export function sum(values: number[]): number {
    return values.reduce((total, value) => total + value, 0);
}
