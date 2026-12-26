import Link from 'next/link';
import { BsFacebook, BsInstagram } from 'react-icons/bs';

import { BrandLink } from '@/src/components/layout/brand-link';
import { MobileMenu } from '@/src/components/layout/mobile-menu';
import { Container } from '@/src/components/ui/container';
import { navItems, socialLinks } from '@/src/lib/seo/site-config';

const socialClassName =
	'inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-[1.35rem] text-brand-accent transition hover:bg-brand-primary/20 lg:text-base lg:text-brand-ink lg:hover:text-brand-accent';

export function SiteHeader() {
	return (
		<header className='sticky top-0 z-40 border-b border-brand-ink/10 bg-surface-base'>
			<Container className='flex min-h-[4.75rem] items-center justify-between gap-2 sm:gap-4'>
				<BrandLink priority />

				<nav className='hidden lg:block' aria-label='Navegación principal'>
					<ul className='flex items-center gap-1'>
						{navItems.map(item => (
							<li key={item.href}>
								<Link
									href={item.href}
									className='group relative rounded-full px-4 py-2 text-sm font-medium tracking-[0.02em] text-brand-ink transition hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent'
								>
									{item.label}
									<span className='pointer-events-none absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-brand-accent/60 transition-transform duration-300 group-hover:scale-x-100' />
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<div className='-mr-2.5 flex shrink-0 items-center lg:mr-0'>
					<div className='flex items-center lg:gap-2'>
						<a
							href={socialLinks.instagram}
							target='_blank'
							rel='noreferrer noopener'
							aria-label='Instagram de El Método Adulma'
							className={socialClassName}
						>
							<BsInstagram aria-hidden='true' />
						</a>
						<a
							href={socialLinks.facebook}
							target='_blank'
							rel='noreferrer noopener'
							aria-label='Facebook de El Método Adulma'
							className={socialClassName}
						>
							<BsFacebook aria-hidden='true' />
						</a>
					</div>
					<MobileMenu items={navItems} />
				</div>
			</Container>
		</header>
	);
}
