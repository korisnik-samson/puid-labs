import { customerDefaults, demoCustomer, demoPassword, type Customer } from "@/data/customers";
import { newId, readJson, writeJson } from "@/lib/storage";

type Account = {
    id: string;
    customer: Customer;
    password: string;
};

export type SignedInCustomer = {
    id: string;
    customer: Customer;
};

const demoAccount: Account = { id: "demo-ana", customer: demoCustomer, password: demoPassword };

function loadAccounts(): Account[] {
    const accounts = readJson<Account[]>("accounts", [demoAccount]);
    return accounts.map((account) => ({ ...account, customer: { ...customerDefaults, ...account.customer } }));
}

function saveAccounts(accounts: Account[]) {
    writeJson("accounts", accounts);
}

function wait(milliseconds: number) {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function findByEmail(accounts: Account[], email: string) {
    const wanted = email.trim().toLowerCase();
    return accounts.find((account) => account.customer.email.toLowerCase() === wanted);
}

function signedIn(account: Account): SignedInCustomer {
    writeJson("currentId", account.id);
    return { id: account.id, customer: account.customer };
}

export async function registerAccount(customer: Customer, password: string): Promise<SignedInCustomer> {
    await wait(800);
    const accounts = loadAccounts();
    if (findByEmail(accounts, customer.email)) {
        throw new Error("An account with this email already exists. Log in instead, or use another email.");
    }
    const account: Account = { id: newId(), customer, password };
    saveAccounts([...accounts, account]);
    return signedIn(account);
}

export async function logIn(email: string, password: string): Promise<SignedInCustomer> {
    await wait(800);
    const account = findByEmail(loadAccounts(), email);
    if (!account || account.password !== password) {
        throw new Error("The email or password is incorrect. Check them and try again.");
    }
    return signedIn(account);
}

export function logOut() {
    writeJson("currentId", null);
}

export function getSignedInCustomer(): SignedInCustomer | null {
    const currentId = readJson<string | null>("currentId", null);
    const account = loadAccounts().find((a) => a.id === currentId);
    return account ? { id: account.id, customer: account.customer } : null;
}

export async function updateCustomer(id: string, changes: Customer): Promise<SignedInCustomer> {
    await wait(800);
    const accounts = loadAccounts();
    const account = accounts.find((a) => a.id === id);
    if (!account) {
        throw new Error("You are no longer logged in. Log in again to change your profile.");
    }
    const owner = findByEmail(accounts, changes.email);
    if (owner && owner.id !== id) {
        throw new Error("Another account already uses this email. Use a different one.");
    }
    account.customer = changes;
    saveAccounts(accounts);
    return { id, customer: changes };
}
