"use client";

import { useEffect, useState } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import Grid from "@mui/material/Grid";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Stack from "@mui/material/Stack";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Stepper from "@mui/material/Stepper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import PasswordField from "@/components/PasswordField";
import { genres } from "@/data/books";
import { customerDefaults, type ContactBy, type Customer } from "@/data/customers";
import {
    tidyCustomer,
    validateCustomer,
    validateRegistration,
    type FieldErrors,
    type RegistrationValues,
} from "@/lib/validation";

type FieldName = keyof RegistrationValues;
type TextFieldName = "firstName" | "lastName" | "email" | "phone" | "street" | "city" | "postalCode" | "password" | "confirmPassword";

const emptyValues: RegistrationValues = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    postalCode: "",
    favouriteGenres: [],
    ...customerDefaults,
    password: "",
    confirmPassword: "",
};

type SectionName = "account" | "about" | "preferences";

type FormStep = {
    label: string;
    section: SectionName;
    fields: FieldName[];
};

const registrationSteps: FormStep[] = [
    { label: "Your account", section: "account", fields: ["email", "password", "confirmPassword"] },
    {
        label: "About you",
        section: "about",
        fields: ["firstName", "lastName", "phone", "street", "city", "postalCode"],
    },
    { label: "Preferences", section: "preferences", fields: ["favouriteGenres", "contactBy"] },
];

const onePage: FormStep[] = [
    {
        label: "Profile",
        section: "account",
        fields: registrationSteps.flatMap((step) => step.fields),
    },
];

type CustomerFormProps = {
    initialValues?: Customer;
    withPassword?: boolean;
    asWizard?: boolean;
    submitLabel: string;
    onSubmit: (customer: Customer, password: string) => Promise<void>;
    onCancel?: () => void;
};

export default function CustomerForm({
    initialValues,
    withPassword = false,
    asWizard = false,
    submitLabel,
    onSubmit,
    onCancel,
}: CustomerFormProps) {
    const [values, setValues] = useState<RegistrationValues>({ ...emptyValues, ...initialValues });
    const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
    const [showSummary, setShowSummary] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [activeStep, setActiveStep] = useState(0);
    const [moved, setMoved] = useState(false);

    const steps = asWizard ? registrationSteps : onePage;
    const step = steps[activeStep];
    const isLastStep = activeStep === steps.length - 1;

    const errors: FieldErrors<RegistrationValues> = withPassword
        ? validateRegistration(values)
        : validateCustomer(values);

    const problems = step.fields.filter((field) => errors[field]);

    useEffect(() => {
        if (moved) {
            document.getElementById(`step-heading-${activeStep}`)?.focus();
        }
    }, [activeStep, moved]);

    function change<Field extends FieldName>(field: Field, value: RegistrationValues[Field]) {
        setValues({ ...values, [field]: value });
    }

    function touch(field: FieldName) {
        setTouched({ ...touched, [field]: true });
    }

    function errorFor(field: FieldName) {
        return touched[field] ? errors[field] : undefined;
    }

    function fieldProps(field: TextFieldName, hint?: string) {
        const error = errorFor(field);
        return {
            id: field,
            name: field,
            value: values[field],
            onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                change(field, event.target.value),
            onBlur: () => touch(field),
            error: Boolean(error),
            helperText: error ?? hint,
            required: true,
            fullWidth: true,
        };
    }

    function toggleGenre(genre: string) {
        const chosen = values.favouriteGenres;
        change("favouriteGenres", chosen.includes(genre) ? chosen.filter((g) => g !== genre) : [...chosen, genre]);
        touch("favouriteGenres");
    }

    function goToStep(index: number) {
        setShowSummary(false);
        setActiveStep(index);
        setMoved(true);
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSubmitError("");

        if (problems.length > 0) {
            setTouched({ ...touched, ...Object.fromEntries(step.fields.map((field) => [field, true])) });
            setShowSummary(true);
            document.getElementById(problems[0])?.focus();
            return;
        }

        if (!isLastStep) {
            goToStep(activeStep + 1);
            return;
        }

        setSubmitting(true);
        try {
            await onSubmit(tidyCustomer(values), values.password);
        } catch (error) {
            setSubmitError(error instanceof Error ? error.message : "Something went wrong. Please try again.");
        } finally {
            setSubmitting(false);
        }
    }

    function heading(index: number, title: string) {
        return (
            <Stack spacing={0.5}>
                {asWizard && (
                    <Typography variant="body2" color="text.secondary">
                        Step {index + 1} of {steps.length}
                    </Typography>
                )}
                <Typography
                    id={`step-heading-${index}`}
                    tabIndex={-1}
                    variant="h6"
                    component="h2"
                    sx={{ outline: "none" }}
                >
                    {title}
                </Typography>
            </Stack>
        );
    }

    const accountSection = (
        <Stack spacing={2} key="account">
            {heading(0, "Your account")}
            <Grid container spacing={2}>
                <Grid size={12}>
                    <TextField
                        label="Email"
                        type="email"
                        autoComplete="email"
                        {...fieldProps("email", "You will use it to log in.")}
                    />
                </Grid>
                {withPassword && (
                    <>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <PasswordField
                                label="Password"
                                autoComplete="new-password"
                                {...fieldProps("password", "At least 8 characters, with a letter and a number.")}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <PasswordField
                                label="Repeat password"
                                autoComplete="new-password"
                                {...fieldProps("confirmPassword")}
                            />
                        </Grid>
                    </>
                )}
            </Grid>
        </Stack>
    );

    const aboutSection = (
        <Stack spacing={2} key="about">
            {heading(1, "About you")}
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField label="First name" autoComplete="given-name" {...fieldProps("firstName")} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField label="Last name" autoComplete="family-name" {...fieldProps("lastName")} />
                </Grid>
                <Grid size={12}>
                    <TextField
                        label="Phone"
                        type="tel"
                        autoComplete="tel"
                        {...fieldProps("phone", "We only use it about your reservations.")}
                    />
                </Grid>
                <Grid size={12}>
                    <TextField label="Street and house number" autoComplete="address-line1" {...fieldProps("street")} />
                </Grid>
                <Grid size={{ xs: 12, sm: 8 }}>
                    <TextField label="Town or city" autoComplete="address-level2" {...fieldProps("city")} />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                    <TextField
                        label="Postal code"
                        autoComplete="postal-code"
                        slotProps={{ htmlInput: { inputMode: "numeric" } }}
                        {...fieldProps("postalCode")}
                    />
                </Grid>
            </Grid>
        </Stack>
    );

    const preferencesSection = (
        <Stack spacing={3} key="preferences">
            {heading(2, "Preferences")}

            <FormControl
                id="favouriteGenres"
                tabIndex={-1}
                component="fieldset"
                required
                error={Boolean(errorFor("favouriteGenres"))}
            >
                <FormLabel component="legend">Favourite genres</FormLabel>
                <FormGroup row>
                    {genres.map((genre) => (
                        <FormControlLabel
                            key={genre}
                            label={genre}
                            control={
                                <Checkbox
                                    checked={values.favouriteGenres.includes(genre)}
                                    onChange={() => toggleGenre(genre)}
                                />
                            }
                        />
                    ))}
                </FormGroup>
                <FormHelperText>
                    {errorFor("favouriteGenres") ?? "We use them to recommend books to you."}
                </FormHelperText>
            </FormControl>

            <FormControl id="contactBy" component="fieldset">
                <FormLabel component="legend">When a reserved book arrives, tell me by</FormLabel>
                <RadioGroup
                    name="contactBy"
                    value={values.contactBy}
                    onChange={(event) => change("contactBy", event.target.value as ContactBy)}
                >
                    <FormControlLabel value="email" control={<Radio />} label="Email" />
                    <FormControlLabel value="sms" control={<Radio />} label="Text message (SMS)" />
                </RadioGroup>
            </FormControl>
        </Stack>
    );

    const sections: Record<SectionName, React.ReactNode> = {
        account: accountSection,
        about: aboutSection,
        preferences: preferencesSection,
    };

    return (
        <Stack component="form" noValidate onSubmit={handleSubmit} spacing={4}>
            {asWizard && (
                <Stepper activeStep={activeStep} alternativeLabel>
                    {steps.map((s) => (
                        <Step key={s.label}>
                            <StepLabel>{s.label}</StepLabel>
                        </Step>
                    ))}
                </Stepper>
            )}

            {showSummary && problems.length > 0 && (
                <Alert severity="error">
                    {problems.length === 1
                        ? "One field needs your attention. It is marked below."
                        : `${problems.length} fields need your attention. They are marked below.`}
                </Alert>
            )}
            {submitError && <Alert severity="error">{submitError}</Alert>}

            {asWizard ? sections[step.section] : [accountSection, aboutSection, preferencesSection]}

            <Stack direction="row" spacing={2}>
                {asWizard && activeStep > 0 && (
                    <Button size="large" onClick={() => goToStep(activeStep - 1)} disabled={submitting}>
                        Back
                    </Button>
                )}
                <Button type="submit" variant="contained" size="large" loading={submitting}>
                    {isLastStep ? submitLabel : "Next"}
                </Button>
                {onCancel && (
                    <Button size="large" onClick={onCancel} disabled={submitting}>
                        Cancel
                    </Button>
                )}
            </Stack>
        </Stack>
    );
}
