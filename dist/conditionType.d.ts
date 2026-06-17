declare function getUser(): {
    name: string;
    age: number;
};
type GetUserType<T> = T extends (...args: any[]) => infer R ? R : never;
type User = GetUserType<typeof getUser>;
