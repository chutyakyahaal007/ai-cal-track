import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../config/firebase";

export const saveUserToFirestore = async (userId: string, email: string, additionalData: any = {}) => {
    if (!userId) return;

    const userRef = doc(db, "user", userId);
    
    try {
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
            await setDoc(userRef, {
                email,
                createdAt: new Date().toISOString(),
                ...additionalData,
            });
            console.log("User created in Firestore");
        } else {
            // User exists, we might want to update last login or merge data
            await setDoc(userRef, {
                lastLogin: new Date().toISOString(),
                ...additionalData
            }, { merge: true });
            console.log("User updated in Firestore");
        }
    } catch (error) {
        console.error("Error saving user to Firestore:", error);
    }
};
