import axios from "axios";
import { createContext, useContext, useReducer } from "react";
import api from "../utils/api";

const Authcontext = createContext();


const Authreducer = (state, action) => {
    switch (action.type) {
        case "login_start":
            return { ...state, loading: true, error: null }
        case "login_success":
            return {
                ...state, loading: false, isAuthenticated: true,
                token: action.payload.token, user: action.payload.user, error: null
            }
        case "login_fail":
            return {
                ...state, isAuthenticated: false, loading: false,
                error: action.payload.error, token: null, user: null
            }
        case " log_out":
            return { ...state, token: null, user: null, error: null, isAuthenticated: false }

    }

}


const initial_state = {
    isAuthenticated: false,
    user: null,
    loading: true,
    token: null,
    error: null
}

export const AuthProvider = ({ children }) => {

    const [state, dispatch] = useReducer(Authreducer, initial_state)

    // const login = async () => {
    //     try {

    //     }
    //     catch (err) {
    //         console.log(err.responce?.data?.msg || "login failed");
    //         dispatch({ type: "login_fail", payload: err.responce?.data?.msg })

    //     }
    // }

    const sign_up = async ( name  , email , password ) => {
        try{
            if( !name || !email || !password ){
                alert("both field required")
                return ;
            }
            const res  = await api.post("/auth" , {name , email , password} )
            console.log(res.data);
            



        }
        catch(err){
            console.log(err.response?.data?.msg || "registeration error");

            
        }
        
    }

    const value = {
        ...state,
        sign_up
    }

    return (
        <Authcontext.Provider value={value} > {children} </Authcontext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(Authcontext)
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvide")
    }
    return context
}