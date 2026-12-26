import Image from 'next/image';

import { cn } from '@/src/lib/utils/cn';

type HeroMediaProps = {
	videoSrc: string;
	poster: string;
	className?: string;
};

export function HeroMedia({ videoSrc, poster, className }: HeroMediaProps) {
	return (
		<div
			className={cn(
				'relative h-full md:h-[clamp(18rem,45vw,33rem)] w-full overflow-hidden rounded-3xl bg-brand-surface',
				className,
			)}
		>
			<div className='absolute inset-0 [mask-image:linear-gradient(to_bottom_right,black_20%,transparent_49%)]'>
				<Image
					src={poster}
					alt=''
					fill
					priority
					fetchPriority='high'
					sizes='100vw'
					aria-hidden='true'
					className='absolute inset-0 h-full w-full scale-[1.03] object-cover object-center blur-[2px]'
				/>
				<video
					className='absolute inset-0 h-full w-full scale-[1.03] object-cover object-center blur-[2px]'
					autoPlay
					muted
					loop
					playsInline
					preload='none'
					aria-hidden='true'
				>
					<source
						media='(min-width: 1024px)'
						src={videoSrc}
						type='video/mp4'
					/>
				</video>
			</div>
			<div
				className='absolute inset-0 bg-surface-base/40'
				aria-hidden='true'
			/>
			<div
				aria-hidden='true'
				className='absolute inset-0 bg-gradient-to-br from-brand-primary/30 via-brand-surface to-surface-base'
			/>
		</div>
	);
}
