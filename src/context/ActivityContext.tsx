import { createContext, useReducer, type ReactNode } from "react";
import { activityReducer, initialState, type ActivityActions, type ActivityState } from "../reducers/activity-reducer";

export type ActivityContextProp = {
    state: ActivityState
    dispatch: React.ActionDispatch<[actions: ActivityActions]>
}

export type ActivityProviderProp = {
    children: ReactNode
}

export const ActivityContext = createContext<ActivityContextProp>(null!);


export const ActivityProvider = ({ children }: ActivityProviderProp) => {

    const [state, dispatch] = useReducer(activityReducer, initialState)

    return (
        <ActivityContext.Provider value={{
            state,
            dispatch
        }}>
            {children}
        </ActivityContext.Provider>
    )
}