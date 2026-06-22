interface HasId {
    id: number;
}
declare function printId<T extends HasId>(obj: T): void;
