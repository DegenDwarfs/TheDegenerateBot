interface CollectionTraitType {
    name: string,
    quantity: number
}

export interface CollectionTrait {
    name: string,
    types: CollectionTraitType[]
}

export interface Collection {
    traits: CollectionTrait[]
    totalSuppy: number
}

export function getPercentageForTrait(collection: Collection, traitName: string, traitTypeName: string): number {
    const trait = collection.traits.find(e => e.name === traitName);
    if (trait) {
        const traitType = trait?.types.find(e => e.name === traitTypeName.toLowerCase());
        if (traitType) {
            return parseFloat((traitType?.quantity / collection.totalSuppy).toFixed(4));
        }
    }
    return -1;
}