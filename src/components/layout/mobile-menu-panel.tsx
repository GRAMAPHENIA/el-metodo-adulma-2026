'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import { BsXLg } from 'react-icons/bs';

import { Modal } from '@/src/components/ui/modal';
import { cn } from '@/src/lib/utils/cn';
import type { NavItem } from '@/src/types/content';

type MobileMenuPanelProps = {
	items: NavItem[];
	open: boolean;
	contactInView: boolean;
	onClose: () => void;
};

export function MobileMenuPanel({
	items,
	open,
	contactInView,
	onClose,
}: MobileMenuPanelProps) {
	const closeRef = useRef<HTMLButtonElement>(null);
	const pathname = usePathname();
	const currentPath = pathname.replace(/\/$/, '') || '/';
	const currentHref =
		currentPath === '/' && contactInView ? '/#contacto' : currentPath;

	return (
		<Modal
			isOpen={open}
			onClose={onClose}
			title='Menú principal'
			fullScreenMobile
			hideTitle
			hideCloseButton
			initialFocusRef={closeRef}
			panelClassName='px-4 py-0 sm:ml-auto sm:h-auto sm:max-w-md sm:self-start sm:rounded-3xl sm:px-6 sm:pb-6 sm:pt-2'
		>
			<div className='flex min-h-[4.75rem] items-center justify-between gap-4'>
				<p className='pl-4 font-serif text-xl leading-tight text-text-primary'>
					Menú principal
				</p>
				<button
					ref={closeRef}
					type='button'
					onClick={onClose}
					aria-label='Cerrar menú'
					className='inline-flex -mr-2.5 min-h-11 min-w-11 items-center justify-center rounded-full text-lg text-brand-accent transition hover:bg-brand-accent/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/40'
				>
					<BsXLg aria-hidden='true' />
				</button>
			</div>

			<nav aria-label='Navegación móvil' className='reveal-soft !mt-1'>
				<ul className='space-y-1'>
					{items.map(item => {
						const isCurrent = item.href === currentHref;

						return (
							<li key={item.href}>
								<Link
									href={item.href}
									onClick={onClose}
									aria-current={isCurrent ? 'page' : undefined}
									className={cn(
										'flex min-h-12 items-center rounded-xl px-4 text-[1.0625rem] text-brand-accent transition',
										isCurrent
											? 'bg-brand-surface/70 font-semibold'
											: 'hover:bg-brand-surface/40',
									)}
								>
									{item.label}
								</Link>
							</li>
						);
					})}
				</ul>
			</nav>
		</Modal>
	);
}
