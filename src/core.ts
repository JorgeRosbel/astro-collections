import type { PaginateFunction, Page } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { PaginationOptions  } from '@/types';


export const getCollectionEntries = async <U extends Record<string, any>>(
    collection: keyof U,
    options?: {
        filterFn?: (entry: CollectionEntry<keyof U>) => boolean;
        sortByFn?: (a: CollectionEntry<keyof U>, b: CollectionEntry<keyof U>) => number;
    }
): Promise<CollectionEntry<keyof U>[]> => {
    let items = await getCollection(collection) as CollectionEntry<keyof U>[];

    if (options?.filterFn) {
        items = items.filter(options.filterFn);
    }

    if (options?.sortByFn) {
        items = items.sort(options.sortByFn);
    }

    return items;
}


export function createCollectionPagination<U extends Record<string, any>>(options: PaginationOptions<U>) {
    const {
        pageSize,
        sortByFn ,
        filterFn,
        collection
    } = options;

    return async ({ paginate }: { paginate: PaginateFunction }): Promise<Array<{
        params: { page: string | undefined };
        props: { page: Page<CollectionEntry<keyof U>> };
    }>> => {
        let items = await getCollection(collection) as CollectionEntry<keyof U>[];

        if (filterFn) {
            items = items.filter(filterFn);
        }

        if (sortByFn) {
            items = items.sort(sortByFn);
        } 

        return paginate(items, { pageSize });
    };
}