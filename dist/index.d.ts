/**
 *
 * @param {string[]} properties
 * @returns
 */
export default function select(properties?: Array<string> | string): {
    from: (queryable: any[]) => typeof select;
    where: (predicate: (value: any, index: number, array: any[]) => boolean) => typeof select;
    joinQuery: (key: string, queryable: any[], identifier: string) => typeof select;
    value: () => any[];
};
//# sourceMappingURL=index.d.ts.map