import { fetchCollection } from "../utilities/opensea/fetchCollection";
import { Collection } from "../datamodel/Collection";
import { log } from "../utilities/log";

export let collection: Collection;

export async function setCollection() {
    try {
        const newCollection: Collection = await fetchCollection();
        if (newCollection) {
            collection = newCollection;
        }
    }
    catch (e) {
        if (!(e instanceof Error)) { throw e; }
        log(e.message);
    }
}