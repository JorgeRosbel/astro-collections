import { type CollectionEntry } from 'astro:content';

export type SortByFn<U extends Record<string, any>> = (
    a: CollectionEntry<keyof U>, 
    b: CollectionEntry<keyof U>
) => number;

export type FilterFn<U extends Record<string, any>> = (
    post: CollectionEntry<keyof U>
) => boolean;

export interface PaginationOptions<U extends Record<string, any>> {
    pageSize: number;
    sortByFn?: SortByFn<U>;
    filterFn?: FilterFn<U>;
    collection: keyof U;
}
