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

const LONG_IDENTIFIER = "segment01-segment02-segment03-segment04-segment05-segment06-segment07-segment08-segment09-segment10-segment11-segment12-segment13-segment14-segment15-segment16-segment17-segment18-segment19-segment20-segment21-segment22-segment23-segment24-segment25-segment26-segment27-segment28-segment29-segment30-segment31-segment32-segment33-segment34-segment35-segment36-segment37-segment38-segment39-segment40-";

function render(list: Item[]): string {
    return list
        .map((item) => `${capitalize(item.name)} (${formatDate(item.createdAt)})`)
        .join("\n");
}


console.log(render(items));
