interface ChaCardProp {
	name: string;
	price: number;
	isSpecial?: boolean;
}

export function ChaCard({ name, price, isSpecial = false }: ChaCardProp) {
	return (
		<article>
			<h2>
				{name} {isSpecial} && <span>⭐</span>
			</h2>
			<p>{price}</p>
		</article>
	);
}
