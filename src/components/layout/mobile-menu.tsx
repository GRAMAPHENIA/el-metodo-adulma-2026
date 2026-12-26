'use client';

import dynamic from 'next/dynamic';
import { useCallback, useState } from 'react';
import { BsList } from 'react-icons/bs';

import { withViewTransition } from '@/src/lib/utils/view-transition';
import type { NavItem } from '@/src/types/content';

const MobileMenuPanel = dynamic(
	() =>
		import('@/src/components/layout/mobile-menu-panel').then(
			module => module.MobileMenuPanel,
		),
	{
		ssr: false,
		loading: () => null,
	},
);

type MobileMenuProps = {
	items: NavItem[];
};

export function MobileMenu({ items }: MobileMenuProps) {
	const [open, setOpen] = useState(false);
	const [contactInView, setContactInView] = useState(false);

	const openMenu = () => {
		const contact = document
			.getElementById('contacto')
			?.getBoundingClientRect();
		const middle = window.innerHeight / 2;

		withViewTransition(() => {
			setContactInView(
				contact !== undefined &&
					contact.top < middle &&
					contact.bottom > middle,
			);
			setOpen(true);
		});
	};

	const closeMenu = useCallback(() => {
		withViewTransition(() => setOpen(false));
	}, []);

	return (
		<>
			<button
				type='button'
				onClick={openMenu}
				aria-label='Abrir menú principal'
				aria-haspopup='dialog'
				aria-expanded={open}
				className='inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-brand-accent transition hover:bg-brand-primary/20 lg:hidden'
			>
				<BsList aria-hidden='true' className='text-[1.75rem]' />
			</button>

			<MobileMenuPanel
				items={items}
				open={open}
				contactInView={contactInView}
				onClose={closeMenu}
			/>
		</>
	);
}
