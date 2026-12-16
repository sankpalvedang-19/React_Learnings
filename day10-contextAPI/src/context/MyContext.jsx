import { createContext } from "react";
import { useState } from "react";

export const MyStore = createContext();

//make a provider of our store who handle data and serves to the customer 
export const ContextProvider = ({children})=>{

    const [centralValue, setCentralValue] = useState("I am from Context")

    return <MyStore.Provider value={centralValue}>
        {children}
    </MyStore.Provider>
}