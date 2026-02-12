import { useUser } from "@clerk/clerk-expo";
import { useEffect } from "react";
import { saveUserToFirestore } from "../services/userService";

export function UserUpdater() {
    const { user } = useUser();

    useEffect(() => {
        if (user) {
            saveUserToFirestore(user.id, user.primaryEmailAddress?.emailAddress || "", {
                firstName: user.firstName,
                lastName: user.lastName,
                imageUrl: user.imageUrl,
            });
        }
    }, [user]);

    return null;
}
