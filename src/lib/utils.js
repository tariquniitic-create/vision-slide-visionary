import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
	return twMerge(clsx(inputs));
}

// Optimize Unsplash (and similar) image URLs for faster delivery:
// serves a right-sized, auto-format (WebP/AVIF), compressed image.
export function optimizeImage(url, { w = 1600, q = 70 } = {}) {
	if (!url || typeof url !== 'string') return url;
	if (!url.includes('images.unsplash.com')) return url;
	const [base] = url.split('?');
	return `${base}?auto=format&fit=crop&w=${w}&q=${q}`;
}