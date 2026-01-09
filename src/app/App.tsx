import React, { Suspense } from "react";
import { HomePage } from "../pages/home";
import "./App.css";

const Board = React.lazy(() =>
    import("board/page").then((module) => ({ default: module.Component })),
);

function App() {
    return (
        <>
            <HomePage />
            <Suspense fallback="Loading...">
                <Board />
            </Suspense>
        </>
    );
}

export default App;
