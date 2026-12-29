export type ContactBy = "email" | "sms";

export type Customer = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    postalCode: string;
    favouriteGenres: string[];
    contactBy: ContactBy;
    newsletter: boolean;
};

export const customerDefaults: Pick<Customer, "contactBy" | "newsletter"> = {
    contactBy: "email",
    newsletter: false,
};

export const demoCustomer: Customer = {
    firstName: "Ana",
    lastName: "Marković",
    email: "ana@example.com",
    phone: "+381 64 123 4567",
    street: "Bulevar oslobođenja 10",
    city: "Belgrade",
    postalCode: "11000",
    favouriteGenres: ["Mystery", "Gothic"],
    contactBy: "email",
    newsletter: true,
};

export const demoPassword = "booknook1";
