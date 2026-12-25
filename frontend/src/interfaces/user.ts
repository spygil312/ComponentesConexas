export interface User {
    id: number;
    username: string;
    email: string;
}

export interface AuthResponse {
    message: string;
    user: User;
    token: string;
}