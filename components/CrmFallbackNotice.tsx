/** Shown when the CRM capture script could not load (e.g. blocked), so forms can't send. */
const CrmFallbackNotice = () => (
	<div role='alert' className='rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800'>
		We couldn&apos;t load our request form service (an ad blocker can cause this). Please
		email{" "}
		<a href='mailto:business@mybuma.com' className='font-semibold underline'>
			business@mybuma.com
		</a>{" "}
		or call{" "}
		<a href='tel:+2347040925563' className='font-semibold underline'>
			+234 704 092 5563
		</a>{" "}
		instead.
	</div>
);

export default CrmFallbackNotice;
