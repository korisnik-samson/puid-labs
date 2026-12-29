import type { Metadata } from "next";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Link from "@/components/Link";

export const metadata: Metadata = {
    title: "Help",
};

type Question = {
    id: string;
    question: string;
    answer: React.ReactNode;
};

const topics: { heading: string; questions: Question[] }[] = [
    {
        heading: "Reserving books",
        questions: [
            {
                id: "reserve",
                question: "How do I reserve a book?",
                answer: (
                    <>
                        Open the book in the <Link href="/">catalogue</Link> and press <b>Reserve</b>. You need an
                        account for this; if you aren&apos;t logged in, the shop asks you to log in first and then
                        brings you back to the book. You can also ask Ollie, the owl at the bottom right.
                    </>
                ),
            },
            {
                id: "pickup",
                question: "When can I pick up my book?",
                answer: (
                    <>
                        When it has arrived. Its status in <Link href="/basket">your basket</Link> changes to{" "}
                        <b>Arrived: ready for pickup</b>, and we tell you by email or text message, whichever you
                        chose in your profile. You pay when you pick it up.
                    </>
                ),
            },
            {
                id: "change",
                question: "Can I change or cancel a reservation?",
                answer: (
                    <>
                        Yes, as long as the book hasn&apos;t arrived. In your basket, change the number of copies
                        with − and +, or press <b>Cancel reservation</b>. Right-click a book (or press ⋮) for the
                        same actions in a menu.
                    </>
                ),
            },
        ],
    },
    {
        heading: "Reviews",
        questions: [
            {
                id: "rate",
                question: "Why can't I rate a book?",
                answer: (
                    <>
                        You can rate and review a book once you have picked it up, so every review comes from someone
                        who really has the book. Open the book and go to the <b>Reviews</b> tab.
                    </>
                ),
            },
        ],
    },
    {
        heading: "Your account",
        questions: [
            {
                id: "newsletter",
                question: "How do I stop the newsletter?",
                answer: (
                    <>
                        On <Link href="/profile">My account</Link>, turn off the <b>Monthly newsletter</b> switch. It
                        takes effect at once.
                    </>
                ),
            },
            {
                id: "data",
                question: "Where is my data kept?",
                answer: (
                    <>
                        Book Nook is a prototype for a university course. Everything you enter stays in this browser
                        and is never sent anywhere. Don&apos;t use a real password.
                    </>
                ),
            },
        ],
    },
];

export default function HelpPage() {
    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                Help
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
                Answers to the questions customers ask most. Click a question to open its answer.
            </Typography>
            {topics.map((topic) => (
                <Box component="section" key={topic.heading} sx={{ mb: 4 }}>
                    <Typography variant="h6" component="h2" gutterBottom>
                        {topic.heading}
                    </Typography>
                    {topic.questions.map((item) => (
                        <Accordion key={item.id} disableGutters>
                            <AccordionSummary
                                expandIcon={<ExpandMoreIcon />}
                                aria-controls={`${item.id}-answer`}
                                id={`${item.id}-question`}
                            >
                                <Typography component="span">{item.question}</Typography>
                            </AccordionSummary>
                            <AccordionDetails id={`${item.id}-answer`}>
                                <Typography color="text.secondary">{item.answer}</Typography>
                            </AccordionDetails>
                        </Accordion>
                    ))}
                </Box>
            ))}
        </Container>
    );
}
