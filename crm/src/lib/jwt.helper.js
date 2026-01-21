"use server";

import jwt from "jsonwebtoken";

/**
 * VERIFY JWT (valid or fake)
 * @param {string} token
 * @returns {object|null} decoded payload OR null if invalid
 */
export async function verifyJWT(token) {

    console.log("jwt",token);
    
    try {
        if (!token) return null;

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log("sdsdf",decoded);
        

        return decoded; // { id, email, role, iat, exp }
    } catch (error) {

        console.log(error);
        

        return null; // invalid / expired / fake token
    }
}

/**
 * CHECK JWT VALIDITY (boolean)
 */
export async function isValidJWT(token) {
    try {
        jwt.verify(token, process.env.JWT_SECRET);
        return true;
    } catch {
        return false;
    }
}
