import { nanoid } from "nanoid";
import { useState, type FormEvent } from "react";

type TBoard = {
    id: string;
    title: string;
};

export function HomePage() {
    const [boards, setBoards] = useState<TBoard[]>([]);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        if (!formData.get("title")) return;
        setBoards((boards) => [
            ...boards,
            { id: nanoid(), title: formData.get("title") as string },
        ]);
        e.currentTarget.reset();
    };

    return (
        <div>
            <h1>Boards</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" name="title" placeholder="title" />
                <button>Create</button>
            </form>
            <div>
                {boards.map((board) => (
                    <div key={board.id}>{board.title}</div>
                ))}
            </div>
        </div>
    );
}
