export async function fetchItems(): Promise<unknown[]> {
    const response = await fetch("/api/items");
    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json();
}
