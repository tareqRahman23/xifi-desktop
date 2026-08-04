import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
	gsap.registerPlugin(ScrollTrigger);
}

export function staggerEntrance(node: HTMLElement, { delay = 0, y = 30, duration = 0.6 } = {}) {
	gsap.from(node, {
		y,
		opacity: 0,
		duration,
		ease: 'power3.out',
		delay,
		scrollTrigger: {
			trigger: node,
			start: 'top bottom-=50',
			toggleActions: 'play none none none'
		}
	});

	return {
		destroy() {
			ScrollTrigger.getById(node.id)?.kill();
		}
	};
}

export function tilt3D(node: HTMLElement) {
	const handleMouseMove = (e: MouseEvent) => {
		const rect = node.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;
		const centerX = rect.width / 2;
		const centerY = rect.height / 2;
		const rotateX = ((y - centerY) / centerY) * -10; // max 10 deg tilt
		const rotateY = ((x - centerX) / centerX) * 10;

		gsap.to(node, {
			rotateX,
			rotateY,
			transformPerspective: 1000,
			ease: 'power2.out',
			duration: 0.4
		});
	};

	const handleMouseLeave = () => {
		gsap.to(node, {
			rotateX: 0,
			rotateY: 0,
			ease: 'power2.out',
			duration: 0.6
		});
	};

	node.addEventListener('mousemove', handleMouseMove);
	node.addEventListener('mouseleave', handleMouseLeave);

	return {
		destroy() {
			node.removeEventListener('mousemove', handleMouseMove);
			node.removeEventListener('mouseleave', handleMouseLeave);
		}
	};
}
