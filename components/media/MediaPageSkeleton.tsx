/** Route-level loading state for the media listing pages. */
const MediaPageSkeleton = ({ heroClassName }: { heroClassName: string }) => (
	<div className='flex min-h-screen flex-col bg-gray-50'>
		<section
			className={`bg-gradient-to-br px-6 py-20 md:py-28 ${heroClassName}`}
		>
			<div className='mx-auto flex max-w-4xl flex-col items-center gap-8'>
				<div className='h-8 w-48 animate-pulse rounded-full bg-white/15' />
				<div className='h-14 w-3/4 animate-pulse rounded-xl bg-white/20' />
				<div className='h-6 w-2/3 animate-pulse rounded bg-white/10' />
				<div className='mt-6 h-16 w-full max-w-2xl animate-pulse rounded-full bg-white/80' />
			</div>
		</section>
		<main className='mx-auto w-full max-w-7xl flex-1 px-6 py-12'>
			<div className='mb-8 h-8 w-56 animate-pulse rounded bg-gray-200' />
			<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
				{Array.from({ length: 6 }).map((_, index) => (
					<div
						key={index}
						className='rounded-2xl border border-gray-100 bg-white p-6 shadow-sm'
					>
						<div className='mb-5 flex items-center justify-between'>
							<div className='h-14 w-14 animate-pulse rounded-xl bg-gray-100' />
							<div className='h-7 w-24 animate-pulse rounded-full bg-gray-100' />
						</div>
						<div className='mb-3 h-5 w-3/4 animate-pulse rounded bg-gray-200' />
						<div className='mb-6 h-4 w-1/2 animate-pulse rounded bg-gray-100' />
						<div className='mb-6 grid grid-cols-2 gap-2'>
							<div className='h-16 animate-pulse rounded-xl bg-gray-100' />
							<div className='h-16 animate-pulse rounded-xl bg-gray-100' />
						</div>
						<div className='h-12 animate-pulse rounded-xl bg-gray-200' />
					</div>
				))}
			</div>
		</main>
	</div>
);

export default MediaPageSkeleton;
