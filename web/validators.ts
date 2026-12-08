const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
    return EMAIL_PATTERN.test(value);
}

export function isInRange(value: number, min: number, max: number): boolean {
    return value >= min && value <= max;
}

export function hasMinLength(value: string, minLength: number): boolean {
    return value.length >= minLength;
}
