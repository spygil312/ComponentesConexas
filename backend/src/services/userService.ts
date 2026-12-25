import db from "../database/connection.js"
import bcrypt from "bcryptjs"
import type { UserData, UserResponse } from "../interfaces/user.js"

export const registerUser = async (data: UserData): Promise<UserResponse> => {
    const username = data.username.trim();
    const email = data.email.trim().toLowerCase();

    // Hash the password before saving it
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const result = await db.query(`
        INSERT INTO users (username, email, password)
        VALUES ($1, $2, $3)
        RETURNING id, username, email`,
        [username, email, hashedPassword]
    );
    return result.rows[0] as UserResponse;
}

export const authenticateUser = async (email: string, password: string): 
    Promise<UserResponse | null> => {

    const result = await db.query(
        `SELECT id, username, email, password
         FROM users
         WHERE email = $1`,
        [email.trim().toLowerCase()]
    );

    if (result.rows.length === 0) return null;

    const user = result.rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) return null;
   
    return { id: user.id, username: user.username, email: user.email };
};