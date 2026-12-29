"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Customer } from "@/data/customers";
import * as accounts from "@/lib/accounts";
import type { SignedInCustomer } from "@/lib/accounts";

type AuthContextValue = {
    customer: Customer | null;
    customerId: string | null;
    ready: boolean;
    logIn: (email: string, password: string) => Promise<void>;
    register: (customer: Customer, password: string) => Promise<void>;
    updateProfile: (changes: Customer) => Promise<void>;
    logOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [signedIn, setSignedIn] = useState<SignedInCustomer | null>(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSignedIn(accounts.getSignedInCustomer());
        setReady(true);
    }, []);

    async function logIn(email: string, password: string) {
        setSignedIn(await accounts.logIn(email, password));
    }

    async function register(customer: Customer, password: string) {
        setSignedIn(await accounts.registerAccount(customer, password));
    }

    async function updateProfile(changes: Customer) {
        if (signedIn === null) {
            throw new Error("You are no longer logged in. Log in again to change your profile.");
        }
        setSignedIn(await accounts.updateCustomer(signedIn.id, changes));
    }

    function logOut() {
        accounts.logOut();
        setSignedIn(null);
    }

    const value: AuthContextValue = {
        customer: signedIn?.customer ?? null,
        customerId: signedIn?.id ?? null,
        ready,
        logIn,
        register,
        updateProfile,
        logOut,
    };

    return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth(): AuthContextValue {
    const value = useContext(AuthContext);
    if (value === null) {
        throw new Error("useAuth() must be used inside <AuthProvider>. Check app/layout.tsx.");
    }
    return value;
}
