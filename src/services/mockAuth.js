// Mock Firebase auth functions
export const mockAuth = {
    createUserWithEmailAndPassword: async (auth, email, _password) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        if (email === "test@error.com") throw new Error("Email already in use");
        return { user: { email } };
    },
    signInWithEmailAndPassword: async (auth, email, password) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        if (password === "wrong") throw new Error("Invalid password");
        return { user: { email } };
    }
};
