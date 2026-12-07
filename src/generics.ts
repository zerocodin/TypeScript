function wrapInArray<T>(item: T): T[] {
	return [item];
}

wrapInArray("cold");
wrapInArray(120);
wrapInArray({ flavor: "more caffaine" });

function pair<A, B>(a: A, b: B): [A, B] {
	return [a, b];
}

pair('hot', 20)
pair('cold',{sugar:'more'})

interface Box<T>{
    content:T
}

const numberBox:Box<number> = {content:10}
const numberBoxCup:Box<string>={content:'10'}

interface ApiPromise<T>{
    status:number,
    data:T
}

const res:ApiPromise<{flavor:string}>={
    status:200,
    data:{flavor:'sweet'}
}