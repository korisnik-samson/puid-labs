import type { Customer } from "@/data/customers";

export type RegistrationValues = Customer & {
    password: string;
    confirmPassword: string;
};

export type LoginValues = {
    email: string;
    password: string;
};

export type FieldErrors<Values> = Partial<Record<keyof Values, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isBlank(text: string) {
    return text.trim() === "";
}

function isPhoneNumber(text: string) {
    const digits = text.replace(/\D/g, "").length;
    return /^\+?[\d\s()/-]+$/.test(text.trim()) && digits >= 8 && digits <= 15;
}

function checkEmail(email: string): string | undefined {
    if (isBlank(email)) {
        return "Enter your email address.";
    }
    if (!emailPattern.test(email.trim())) {
        return "Enter an email address like name@example.com.";
    }
    return undefined;
}

export function validateCustomer(values: Customer): FieldErrors<Customer> {
    const errors: FieldErrors<Customer> = {};

    if (isBlank(values.firstName)) {
        errors.firstName = "Enter your first name.";
    }
    if (isBlank(values.lastName)) {
        errors.lastName = "Enter your last name.";
    }
    const emailError = checkEmail(values.email);
    if (emailError) {
        errors.email = emailError;
    }
    if (isBlank(values.phone)) {
        errors.phone = "Enter your phone number.";
    } else if (!isPhoneNumber(values.phone)) {
        errors.phone = "Enter a phone number like +381 64 123 4567.";
    }
    if (isBlank(values.street)) {
        errors.street = "Enter your street and house number.";
    }
    if (isBlank(values.city)) {
        errors.city = "Enter your town or city.";
    }
    if (isBlank(values.postalCode)) {
        errors.postalCode = "Enter your postal code.";
    } else if (!/^\d{5}$/.test(values.postalCode.trim())) {
        errors.postalCode = "A postal code has 5 digits, e.g. 11000.";
    }
    if (values.favouriteGenres.length === 0) {
        errors.favouriteGenres = "Choose at least one genre.";
    }

    return errors;
}

export function validateRegistration(values: RegistrationValues): FieldErrors<RegistrationValues> {
    const errors: FieldErrors<RegistrationValues> = validateCustomer(values);

    if (values.password.length < 8 || !/[a-z]/i.test(values.password) || !/\d/.test(values.password)) {
        errors.password = "Use at least 8 characters, with at least one letter and one number.";
    }
    if (values.confirmPassword === "") {
        errors.confirmPassword = "Type your password again.";
    } else if (values.confirmPassword !== values.password) {
        errors.confirmPassword = "The two passwords are different. Type the same password twice.";
    }

    return errors;
}

export function validateLogin(values: LoginValues): FieldErrors<LoginValues> {
    const errors: FieldErrors<LoginValues> = {};

    const emailError = checkEmail(values.email);
    if (emailError) {
        errors.email = emailError;
    }
    if (values.password === "") {
        errors.password = "Enter your password.";
    }

    return errors;
}

export function tidyCustomer(values: Customer): Customer {
    return {
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        street: values.street.trim(),
        city: values.city.trim(),
        postalCode: values.postalCode.trim(),
        favouriteGenres: values.favouriteGenres,
        contactBy: values.contactBy,
        newsletter: values.newsletter,
    };
}
