import { useSelector, useDispatch } from "react-redux";

function Contador(){
    const valor = useSelector(state => state.valor);
    const dispatch = useDispatch();

    return (
        <div>
            <h2>Contador</h2>
            <h3>{valor}</h3>
            <button onClick={() => dispatch({ type: "INCREMENTAR" })}> + </button>
            <button onClick={() => dispatch({ type: "DECREMENTAR" })}> - </button>
        </div>
    )
}

export default Contador;