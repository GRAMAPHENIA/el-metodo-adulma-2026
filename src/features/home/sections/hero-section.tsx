import Link from 'next/link';
import { MdArrowOutward } from 'react-icons/md';

import { Container } from '@/src/components/ui/container';
import { homeHero } from '@/src/features/home/home-content';
import { HeroMedia } from '@/src/features/home/sections/hero-media';

export function HeroSection() {
	return (
		<section className='relative overflow-hidden bg-surface-base'>
			<Container className='pointer-events-none absolute inset-0 z-0 flex items-stretch justify-center py-4 md:items-center md:py-0'>
				<HeroMedia
					poster={homeHero.poster}
					videoSrc={homeHero.videoSrc}
				/>
			</Container>

			<Container className='relative z-10 px-6 py-14 md:py-[clamp(3.25rem,8vw,6rem)] md:pl-14 md:pr-0'>
				<div className='max-w-[76rem]'>
					<p className='text-sm font-medium tracking-[0.03em] text-brand-accent/85'>
						El METODO ADULMA®
					</p>
					<h1 className='mt-4 text-balance font-serif text-[clamp(1.7rem,7.6vw,2.25rem)] leading-[1.16] md:text-[clamp(1.9rem,3.7vw,3.2rem)] md:leading-[1.04] text-text-primary'>
						{homeHero.title}
					</h1>
					<p className='mt-5 max-w-[76rem] text-[length:var(--step-0)] leading-relaxed text-text-secondary'>
						{homeHero.description}
					</p>

					<div className='mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4'>
						<Link
							href={homeHero.ctaHref}
							className='inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-brand-ink transition hover:bg-brand-accent hover:text-text-inverted'
						>
							{homeHero.ctaLabel}
							<MdArrowOutward aria-hidden='true' className='text-base' />
						</Link>
						<a
							href='#contacto'
							className='inline-flex min-h-11 items-center justify-center rounded-full border border-brand-accent/35 bg-surface-base/65 px-5 py-3 text-sm font-medium text-brand-accent transition hover:bg-brand-primary/18 hover:text-brand-ink hover:backdrop-blur-sm hover:shadow-card'
						>
							Solicitar asesoramiento
						</a>
					</div>
				</div>
			</Container>
		</section>
	);
}
