import { MY_NAME, AUTHOR_SYMBOLS, tagColors } from "../data/publications.js";

export function VenueTags({ venues }) {
    return (
        <span className="publication-venue">
            {venues.map((venue) => (
                <span key={venue.name} className={`venue-tag ${tagColors[venue.type]}`}>
                    {venue.name}
                </span>
            ))}
        </span>
    );
}

export function AuthorList({ authors }) {
    return authors.map((author, index) => {
        const name = author.name + (AUTHOR_SYMBOLS[author.role] || "");
        const label = author.name === MY_NAME
            ? <strong className="author-self">{name}</strong>
            : name;

        return (
            <span key={author.name}>
                {label}
                {index < authors.length - 1 && ", "}
            </span>
        );
    });
}

export function PaperTag({ tag }) {
    return <span className="tag-item-show">#{tag}</span>;
}
