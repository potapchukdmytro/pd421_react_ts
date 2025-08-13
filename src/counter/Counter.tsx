import type React from "react";
import { useState, type MouseEvent } from "react";

const Counter: React.FC = () => {
    const [counter, setConuter] = useState<number>(0);

    const plusHandler = (event: MouseEvent) => {
        setConuter((prev) => prev + 1);
    }

    const minusHandler = (event: MouseEvent) => {
        setConuter((prev) => prev - 1);
    }

    return (
        <>
            <h1>{counter}</h1>
            <button onClick={plusHandler} style={{margin: "5px", fontSize: "1.5em"}}>+</button>
            <button onClick={minusHandler} style={{margin: "5px", fontSize: "1.5em"}}>-</button>
        </>
    );
};

export default Counter;
