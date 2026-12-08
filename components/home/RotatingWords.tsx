"use client";

import { useEffect, useState } from "react";

const STAGGER_MS = 35;
const CHAR_MS = 500;
const HOLD_MS = 2800;

const durationFor = (word: string) => CHAR_MS + (word.length - 1) * STAGGER_MS;

/**
 * Cycles through `words`, revealing each one letter by letter with a blur,
 * then blurring it out the same way before the next word comes in.
 * The parent can follow the current index via `onChange` (e.g. to swap images).
 */
const RotatingWords = ({
	words,
	className = "",
	startIndex = 0,
	onChange,
}: {
	words: string[];
	className?: string;
	/** Word to start on; remount with a new `key` to jump to another word. */
	startIndex?: number;
	onChange?: (index: number) => void;
}) => {
	const [index, setIndex] = useState(startIndex);
	const [phase, setPhase] = useState<"in" | "out">("in");
	const word = words[index];

	useEffect(() => {
		const delay = phase === "in" ? durationFor(word) + HOLD_MS : durationFor(word);
		const timer = setTimeout(() => {
			if (phase === "in") {
				setPhase("out");
			} else {
				const next = (index + 1) % words.length;
				setIndex(next);
				setPhase("in");
				onChange?.(next);
			}
		}, delay);
		return () => clearTimeout(timer);
	}, [phase, index, word, words.length, onChange]);

	// Split into words so a long phrase ("PR & News Media") can wrap between
	// words on small screens; the letter stagger keeps counting across words.
	let charIndex = 0;
	const parts = word.split(" ").map((part) =>
		Array.from(part).map((char) => ({ char, delay: charIndex++ * STAGGER_MS })),
	);

	return (
		<span className={`relative ${className}`}>
			<span className='sr-only' aria-live='polite'>
				{word}
			</span>
			<span aria-hidden key={`${index}-${phase}`}>
				{parts.map((letters, partIndex) => (
					<span key={partIndex}>
						{partIndex > 0 && " "}
						<span className='inline-block whitespace-nowrap'>
							{letters.map(({ char, delay }, i) => (
								<span
									key={i}
									className={`inline-block ${phase === "in" ? "animate-blurIn" : "animate-blurOut"}`}
									style={{ animationDelay: `${delay}ms` }}
								>
									{char}
								</span>
							))}
						</span>
					</span>
				))}
			</span>
		</span>
	);
};

export default RotatingWords;
