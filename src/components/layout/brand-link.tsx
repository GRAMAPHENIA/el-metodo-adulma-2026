import Image from 'next/image';
import Link from 'next/link';

type BrandLinkProps = {
	priority?: boolean;
};

export function BrandLink({ priority = false }: BrandLinkProps) {
	return (
		<Link
			href='/'
			className='inline-flex min-h-11 items-center gap-3'
			aria-label='El Método Adulma, ir a inicio'
		>
			<Image
				src='/logo-navbar.webp'
				alt=''
				width={1535}
				height={1024}
				className='h-12 w-auto rounded-2xl'
				priority={priority}
			/>
			<span className='hidden font-serif text-xl leading-none text-brand-ink sm:block'>
				El Método Adulma
			</span>
		</Link>
	);
}
