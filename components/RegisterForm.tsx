"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import CustomerForm from "@/components/CustomerForm";
import type { Customer } from "@/data/customers";

type RegisterFormProps = {
    next?: string;
};

export default function RegisterForm({ next }: RegisterFormProps) {
    const router = useRouter();
    const { register } = useAuth();

    async function createAccount(customer: Customer, password: string) {
        await register(customer, password);
        router.replace(next ?? "/profile?welcome=1");
    }

    return <CustomerForm withPassword asWizard submitLabel="Create account" onSubmit={createAccount} />;
}
