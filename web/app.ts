import { formatDate, capitalize } from "./utils";

interface Item {
    id: number;
    name: string;
    createdAt: Date;
}

const items: Item[] = [
    { id: 1, name: "first item", createdAt: new Date(2026, 0, 1) },
    { id: 2, name: "second item", createdAt: new Date(2026, 0, 2) },
];

function render(list: Item[]): string {
    return list
        .map((item) => `${capitalize(item.name)} (${formatDate(item.createdAt)})`)
        .join("\n");
}

console.log(render(items));
