import type { Cha } from "../types";
import { ChaCard } from "./ChaCard";

interface ChaListProps {
	items: Cha[];
}

export function ChaList({ items }: ChaListProps) {
	return (
		<div>
			{items.map((cha) => (
				<ChaCard
					key={cha.id}
					name={cha.name}
					price={cha.price}
					isSpecial={cha.price > 0}
				/>
			))}
		</div>
	);
}
