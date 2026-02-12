import { Provider } from "react-redux";
import store from "./store/index";
import Componente1 from "./components/Componente1";

function App(){
    return (
        <Provider store={store}>
            <h1>Meu Cenário Redux</h1>
            <Componente1 />
        </Provider>
    )
}

export default App;
