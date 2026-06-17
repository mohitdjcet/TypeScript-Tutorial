type User = {
    id: number;
    name: string;
    email: string;
    password: string;
};
type PublicUser = Omit<User, "password">;
declare const user: PublicUser;
