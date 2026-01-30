export function checkAllOrNone(
    obj: Record<string, unknown>,
    properties: string[],
): boolean {
    const presentCount = properties.filter(
        (prop) => obj[prop] !== undefined,
    ).length;

    return presentCount === 0 || presentCount === properties.length;
}
