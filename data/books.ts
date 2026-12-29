export type Review = {
    reader: string;
    rating: number;
    comment: string;
};

export type Audience = "Children" | "Young adults" | "Adults";

export type Book = {
    id: number;
    title: string;
    author: string;
    genre: string;
    audience: Audience;
    year: number;
    editionDate: string;
    price: number;
    rating: number;
    pages: number;
    description: string;
    reviews: Review[];
};

export const books: Book[] = [
    {
        id: 1,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        genre: "Romance",
        audience: "Adults",
        year: 1813,
        editionDate: "2021-03-04",
        price: 12.90,
        rating: 4.6,
        pages: 432,
        description: "Elizabeth Bennet and the proud Mr Darcy misjudge each other, until first impressions give way to something deeper. A sharp, funny look at manners, money and marriage in Regency England.",
        reviews: [
            { reader: "Milica", rating: 5, comment: "Witty from the first line. The dialogue still feels modern." },
            { reader: "Jonas", rating: 4, comment: "Slow start, but the second half is impossible to put down." },
        ],
    },
    {
        id: 2,
        title: "Frankenstein",
        author: "Mary Shelley",
        genre: "Gothic",
        audience: "Adults",
        year: 1818,
        editionDate: "2018-10-31",
        price: 9.50,
        rating: 4.2,
        pages: 280,
        description: "A young scientist brings a creature to life and then abandons it, with tragic results. Often called the first science-fiction novel.",
        reviews: [
            { reader: "Aisha", rating: 5, comment: "The creature is the most human character in the book." },
            { reader: "Marko", rating: 3, comment: "Great ideas, but the letters at the start drag." },
        ],
    },
    {
        id: 3,
        title: "Moby-Dick",
        author: "Herman Melville",
        genre: "Adventure",
        audience: "Adults",
        year: 1851,
        editionDate: "2019-06-12",
        price: 14.90,
        rating: 3.8,
        pages: 635,
        description: "Captain Ahab leads the whaling ship Pequod on an obsessive hunt for the white whale that took his leg.",
        reviews: [
            { reader: "Tom", rating: 4, comment: "Epic when it's about the hunt, a whaling textbook when it isn't." },
            { reader: "Ivana", rating: 3, comment: "Skip the chapters on whale anatomy and you'll enjoy it more." },
        ],
    },
    {
        id: 4,
        title: "Dracula",
        author: "Bram Stoker",
        genre: "Gothic",
        audience: "Adults",
        year: 1897,
        editionDate: "2022-10-20",
        price: 10.90,
        rating: 4.3,
        pages: 418,
        description: "Told through diaries and letters, a group of friends discovers that a Transylvanian count has come to London, and he is not what he seems.",
        reviews: [
            { reader: "Luka", rating: 5, comment: "The diary format makes it genuinely creepy." },
            { reader: "Sara", rating: 4, comment: "Loved the first part in the castle most." },
        ],
    },
    {
        id: 5,
        title: "The Adventures of Sherlock Holmes",
        author: "Arthur Conan Doyle",
        genre: "Mystery",
        audience: "Young adults",
        year: 1892,
        editionDate: "2020-02-14",
        price: 11.50,
        rating: 4.7,
        pages: 307,
        description: "Twelve short cases for the famous detective and his friend Dr Watson, from a stolen royal photograph to a mysterious red-headed league.",
        reviews: [
            { reader: "Nikola", rating: 5, comment: "Short stories, perfect for reading on the bus." },
            { reader: "Emma", rating: 5, comment: "Holmes explaining his deductions never gets old." },
        ],
    },
    {
        id: 6,
        title: "Alice's Adventures in Wonderland",
        author: "Lewis Carroll",
        genre: "Children's",
        audience: "Children",
        year: 1865,
        editionDate: "2015-07-04",
        price: 8.90,
        rating: 4.1,
        pages: 200,
        description: "Alice follows a white rabbit down a hole into a world of talking animals, strange logic and a very angry queen.",
        reviews: [
            { reader: "Ana", rating: 4, comment: "Funnier as an adult than it was as a child." },
            { reader: "David", rating: 4, comment: "Full of wordplay. Read it out loud." },
        ],
    },
    {
        id: 7,
        title: "The Time Machine",
        author: "H. G. Wells",
        genre: "Science Fiction",
        audience: "Young adults",
        year: 1895,
        editionDate: "2017-09-01",
        price: 7.50,
        rating: 4.0,
        pages: 118,
        description: "A Victorian inventor travels to the year 802,701 and finds humanity split into two very different species.",
        reviews: [
            { reader: "Stefan", rating: 4, comment: "Short, and full of big ideas about society." },
            { reader: "Lea", rating: 4, comment: "A classic that most time-travel stories borrow from." },
        ],
    },
    {
        id: 8,
        title: "Treasure Island",
        author: "Robert Louis Stevenson",
        genre: "Adventure",
        audience: "Children",
        year: 1883,
        editionDate: "2016-05-23",
        price: 9.90,
        rating: 4.2,
        pages: 292,
        description: "Young Jim Hawkins finds a pirate's map and sails in search of buried gold, with the charming and dangerous Long John Silver on board.",
        reviews: [
            { reader: "Petar", rating: 4, comment: "Where all the pirate clichés come from." },
            { reader: "Mia", rating: 5, comment: "Long John Silver is a brilliant villain." },
        ],
    },
    {
        id: 9,
        title: "Jane Eyre",
        author: "Charlotte Brontë",
        genre: "Romance",
        audience: "Adults",
        year: 1847,
        editionDate: "2023-01-16",
        price: 13.50,
        rating: 4.5,
        pages: 532,
        description: "An orphaned governess finds love at Thornfield Hall, but the house hides a secret that could destroy everything.",
        reviews: [
            { reader: "Jelena", rating: 5, comment: "Jane is a heroine with a real backbone." },
            { reader: "Omar", rating: 4, comment: "Darker and stranger than I expected, in a good way." },
        ],
    },
    {
        id: 10,
        title: "The Picture of Dorian Gray",
        author: "Oscar Wilde",
        genre: "Gothic",
        audience: "Adults",
        year: 1890,
        editionDate: "2024-04-08",
        price: 10.50,
        rating: 4.4,
        pages: 254,
        description: "A beautiful young man stays young forever while his portrait ages and shows every sin he commits.",
        reviews: [
            { reader: "Vuk", rating: 5, comment: "Every page has a line worth quoting." },
            { reader: "Hana", rating: 4, comment: "Lord Henry steals every scene." },
        ],
    },
    {
        id: 11,
        title: "Gulliver's Travels",
        author: "Jonathan Swift",
        genre: "Satire",
        audience: "Young adults",
        year: 1726,
        editionDate: "2014-11-30",
        price: 11.90,
        rating: 3.9,
        pages: 306,
        description: "A ship's surgeon visits tiny people, giants, a flying island and a land ruled by horses, and each trip mocks a different part of society.",
        reviews: [
            { reader: "Dušan", rating: 4, comment: "The satire still lands, three hundred years later." },
            { reader: "Kate", rating: 3, comment: "Enjoyed Lilliput, the later voyages less." },
        ],
    },
    {
        id: 12,
        title: "Around the World in Eighty Days",
        author: "Jules Verne",
        genre: "Adventure",
        audience: "Young adults",
        year: 1872,
        editionDate: "2025-08-19",
        price: 9.90,
        rating: 4.3,
        pages: 256,
        description: "Phileas Fogg bets his fortune that he can circle the globe in eighty days, with his loyal servant Passepartout and a detective on his trail.",
        reviews: [
            { reader: "Filip", rating: 4, comment: "A race against the clock from start to finish." },
            { reader: "Nora", rating: 5, comment: "Passepartout is the heart of the story." },
        ],
    },
];

export const genres = [...new Set(books.map((book) => book.genre))].sort();

export const audiences: Audience[] = ["Children", "Young adults", "Adults"];

export function getBookById(id: number): Book | undefined {
    return books.find((book) => book.id === id);
}
