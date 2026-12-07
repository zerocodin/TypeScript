import "./App.css";
import { ChaCard } from "./components/ChaCard.tsx";
import { ChaList } from "./components/ChaList.tsx";
import { Counter } from "./components/Counter.tsx";

import type { Cha } from "./types.ts";

const menu: Cha[] = [
	{ id: 1, name: "hot", price: 120 },
	{ id: 2, name: "raw", price: 10 },
	{ id: 3, name: "milk", price: 50 },
];

function App() {
	return (
		<>
			<div>
				<h1>Hello there</h1>
				<ChaCard name={"Headphone"} price={120} />
				<ChaCard name={"Mobile"} price={10000} />
				<ChaCard name={"Laptop"} price={72000} />
			</div>

			<div>
				<Counter />
			</div>
			<div>
				<ChaList items={menu} />
			</div>
		</>
	);
}

export default App;
