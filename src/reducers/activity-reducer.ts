import type { Activity } from "../types"

// Creamos un nuevo type: Describe lo que pasará en el reducer
export type ActivityActions =
    {
        type: 'save-activity',
        // Será el activity: 
        // category: 1,
        // name: '',
        // calories: 0
        // pero ya estará lleno
        payload: { newActivity: Activity }
    }
    |
    {
        type: 'set-activeId',
        // Será el activity: 
        // category: 1,
        // name: '',
        // calories: 0
        // pero ya estará lleno
        payload: { id: Activity['id'] }
    }
    |
    {
        type: 'delete-activity',
        // Será el activity: 
        // category: 1,
        // name: '',
        // calories: 0
        // pero ya estará lleno
        payload: { id: Activity['id'] }
    }
    |
    { 
        type: 'restart-app' 
    }
// Nuevo type para initialState
export type ActivityState = {
    // Será un array de tipo Activity
    activities: Activity[]
    activeId: Activity['id']
}

const localStorageActivities = (): Activity[] => {
    const activities = localStorage.getItem('activities');
    return activities ? JSON.parse(activities) : []
}

// Tendremos un state inicial: Es un objeto de tipo ActivityState
export const initialState: ActivityState = {
    // Inicia como array vacío
    activities: localStorageActivities(),
    activeId: ''
}

// Creamos nuestro reducer
export const activityReducer = (state: ActivityState = initialState, actions: ActivityActions) => {
    if (actions.type === 'save-activity') {
        // Este código maneja la lógica para actualizar el state

        let updatedActivities: Activity[] = [];

        if (state.activeId) {
            updatedActivities = state.activities.map(activity => activity.id === state.activeId ? actions.payload.newActivity : activity);
        } else {
            updatedActivities = [...state.activities, actions.payload.newActivity]
        }

        return {
            ...state, // copia del state
            activities: updatedActivities,
            activeId: ''
        }
    }

    // Si el action es: set-activeId
    if (actions.type === 'set-activeId') {
        return {
            ...state,
            activeId: actions.payload.id
        }
    }

    if (actions.type === 'delete-activity') {
        return {
            ...state,
            activities: state.activities.filter(activity => activity.id !== actions.payload.id)
        }
    }

    if (actions.type === 'restart-app') {
        return {
            activities: [],
            activeId: ''
        }
    }

    return state
}