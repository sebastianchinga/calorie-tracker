import { useEffect, useState } from "react"
import type { ChangeEvent, Dispatch, FormEvent } from "react"
import { v4 as uuid } from "uuid"
import { categories } from "../data/categories"
import type { Activity } from "../types"
import type { ActivityActions, ActivityState } from "../reducers/activity-reducer"
import useActivity from "../hook/useActivity"

// type FormProps = {
//     state: ActivityState
//     dispatch: Dispatch<ActivityActions>
// }

const initialState: Activity = {
    id: uuid(),
    category: 1,
    name: '',
    calories: 0
}

export default function Form() {

    const {state, dispatch} = useActivity();

    const [activity, setActivity] = useState<Activity>(initialState)

    useEffect(() => {
        if (state.activeId) {
            const selectedActivity = state.activities.filter(stateActivity => stateActivity.id === state.activeId)[0];
            setActivity(selectedActivity);
        }
    }, [state.activeId]);

    const handleChange = (e: ChangeEvent<HTMLSelectElement> | ChangeEvent<HTMLInputElement>) => {

        // Validamos si el id del evento es igual a category o calories. Retorna true o false
        const isNumberField = ['category', 'calories'].includes(e.target.id);

        // Setea la actividad
        setActivity({
            ...activity,
            // Si el id es category o calories lo transforma a numero
            [e.target.id]: isNumberField ? +e.target.value : e.target.value
        })
    }

    // Validar los campos name y calories
    const isValidActivity = () => {
        const { name, calories } = activity;
        // Retorna true o false
        return name.trim() !== '' && calories > 0
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({ type: 'save-activity', payload: { newActivity: activity } })
        // Reseteamos los valores
        setActivity({
            ...initialState,
            id: uuid()
        })
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5 bg-white shadow p-10 rounded-lg"
        >
            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="category" className="font-bold">Categoría:</label>
                <select
                    className="border border-slate-300 p-2 rounded-lg w-full bg-white"
                    id="category"
                    value={activity.category}
                    onChange={handleChange}
                >
                    {categories.map(category => (
                        <option
                            value={category.id}
                            key={category.id}
                        >
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="name" className="font-bold">Actividad:</label>
                <input
                    id="name"
                    type="text"
                    className="border border-slate-300 p-2 rounded-lg"
                    placeholder="Ej. Comida, Jugo de Naranja, Ensalada, Ejercicio, Pesas, Bicicleta"
                    value={activity.name}
                    onChange={handleChange}
                />
            </div>

            <div className="grid grid-cols-1 gap-3">
                <label htmlFor="calories" className="font-bold">Calorías:</label>
                <input
                    id="calories"
                    type="number"
                    className="border border-slate-300 p-2 rounded-lg"
                    placeholder="Calorías. Ej: 300 o 500"
                    value={activity.calories}
                    onChange={handleChange}
                />
            </div>

            <input
                disabled={!isValidActivity()}
                type="submit"
                value={activity.category === 1 ? 'Guardar Comida' : 'Guardar Ejercicio'}
                className="bg-gray-800 hover:bg-amber-900 w-full p-2 font-bold uppercase text-white cursor-pointer disabled:opacity-10"
            />
        </form>
    )
}
