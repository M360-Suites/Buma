"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";

/**
 * Loads the CRM lead-capture script once. It listens for submits on the forms
 * matched by `data-selector` and posts their fields to the CRM.
 * The key is the public lead-capture key from CRM → Settings → Lead capture;
 * it is meant to ship in client code.
 */
export const CRM_FORM_SELECTOR = "#checkout-form, #contact-form";
const CRM_CAPTURE_KEY = "pk_live_2badabf8308d59a010e1a64e5f4aeaf6391a38b0133a293c";
const CRM_ENDPOINT = "https://crm-vertical-saas.onrender.com/api/v1/public/leads/inbound";

type Status = "loading" | "ready" | "error";
let status: Status = "loading";
const listeners = new Set<() => void>();
const setStatus = (next: Status) => {
	status = next;
	listeners.forEach((listener) => listener());
};

export const useCrmCaptureStatus = (): Status =>
	useSyncExternalStore(
		(listener) => {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		},
		() => status,
		() => "loading",
	);

const CrmCapture = () => (
	<Script
		src='https://app.crm360online.com/capture.js'
		strategy='afterInteractive'
		data-endpoint={CRM_ENDPOINT}
		data-key={CRM_CAPTURE_KEY}
		data-selector={CRM_FORM_SELECTOR}
		data-tags='buma'
		data-debug={process.env.NODE_ENV === "development" ? "true" : "false"}
		onReady={() => setStatus("ready")}
		onError={() => setStatus("error")}
	/>
);

export default CrmCapture;
