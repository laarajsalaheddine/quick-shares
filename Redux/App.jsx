import DemoRedux from "./DemoRedux";
import { createStore } from "redux";
import { Provider } from "react-redux";
// import thunk from "redux-thunk";
import testReducer from "./redux/Reducers.js";

const store = createStore(testReducer);

export default function App() {

  return (
    <Provider store={store}>
      <div>
        <DemoRedux />
      </div>
    </Provider>
  );
}

/*
initialState (objet contenant l'etat global) -> passer cet objet au Reducer 
  -> créer le store avec "createStore" 
  -> passer le store au Provider (composant de react-redux)
  -> dans le composant DemoRedux, utiliser useSelector pour accéder à l'état global (store) (lecture de l'état)
  -> utiliser useDispatch pour dispatcher les actions (Ecriture de l'état)
  
*/