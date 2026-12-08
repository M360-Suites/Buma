"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";

/**
 * Loads the CRM lead-capture script once. It listens for submits on the forms
 * matched by `data-selector` and posts their fields to the CRM.
 * See CRM → Settings → Lead capture for the key.
 */
export const CRM_FORM_SELECTOR = "#checkout-form, #contact-form";

type Status = "loading" | "ready" | "error";
let status: Status = "loading";
const listeners = new Set<() => void>();
const setStatus = (next: Status) => {
	status = next;
	listeners.forEach((listener) => listener());
};

const hasKey = Boolean(process.env.NEXT_PUBLIC_CRM_CAPTURE_KEY);

export const useCrmCaptureStatus = (): Status =>
	useSyncExternalStore(
		(listener) => {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		},
		() => (hasKey ? status : "error"),
		() => "loading",
	);

const CrmCapture = () => {
	const key = process.env.NEXT_PUBLIC_CRM_CAPTURE_KEY;

	if (!key) {
		if (process.env.NODE_ENV !== "production") {
			console.warn("[CrmCapture] NEXT_PUBLIC_CRM_CAPTURE_KEY is not set; forms will not reach the CRM.");
		}
		return null;
	}

	return (
		<Script
			src='https://app.crm360online.com/capture.js'
			strategy='afterInteractive'
			data-key={key}
			data-selector={CRM_FORM_SELECTOR}
			data-tags='buma'
			data-debug={process.env.NODE_ENV === "development" ? "true" : "false"}
			onReady={() => setStatus("ready")}
			onError={() => setStatus("error")}
		/>
	);
};

export default CrmCapture;
