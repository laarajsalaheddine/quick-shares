import { useId, useRef, useState, useEffect, useMemo, useCallback } from "react";

function InputField({ label, name, placeholder, type }) {
    const idUnique = useId();
    return (
        <div>
            <label htmlFor={idUnique}>{label}</label>
            <input id={idUnique} type={type} name={name} placeholder={placeholder} />
        </div>
    );
}


function TextManager() {
    const id = useId();
    const inputRef = useRef(null);
    const titleRef = useRef(null);

    const handlefocus = () => {
        console.log("je focus sur l'input")
        inputRef.current.focus()
    }
    const handleBlur = () => {
        console.log("je le retire ..... ")
        inputRef.current.blur()
    }

    const viderLeChamp = () => {
        console.log("je vide l'input ..... ")
        inputRef.current.value = "Val init";
    }

    const selectionnerLeChamp = () => {
        console.log("je selectionne")
        inputRef.current.select();
    }

    const changerCouleur = () => {
        console.log("je change la couleur")
        titleRef.current.textContent = titleRef.current.textContent.toUpperCase();
    }

    return (
        <div>
            <h3 ref={titleRef}>Small Title</h3>
            <button onClick={() => changerCouleur()}>Changer letter case</button>
            <hr />
            <label htmlFor={id}>Test</label>
            <br />
            <input type="text" id={id} ref={inputRef} />
            <br />
            <button onClick={() => handlefocus()}>Focus</button>
            <button onClick={() => viderLeChamp()}>Vider</button>
            <button onClick={() => selectionnerLeChamp()}>Selectionner</button>
            <button onClick={() => handleBlur()}>Retirer le focus</button>
        </div>
    );
}


// function DemoUseMemo() {
//     const [users, setUsers] = useState([]);
//     const [search, setSearch] = useState("");
//     const [counter, setCounter] = useState(0);

//     useEffect(() => {
//         fetch("https://api.github.com/users")
//             .then(res => res.json())
//             .then(data => setUsers(data));
//     }, []);


//     const filteredList = useMemo(() => {
//         console.log('triggering useMemeo');
//         return users.filter((elt) => elt.login.toLowerCase().includes(search.toLowerCase()))
//     }, [users, search]);
//     // const filteredList = users.filter((elt, i) => {
//     //     i=== 0 && console.log('calling filtre aon each render')
//     //     return elt.login.toLowerCase().includes(search.toLowerCase())
//     // })



//     return (
//         <>
//             <button onClick={() => setCounter(p => p + 1)}>Re-afficher (++)</button>
//             <hr />
//             <h3>{counter}</h3>
//             <input type="text" name="search" placeholder="Enter a search word ..." value={search} onChange={(e) => setSearch(e.target.value.trim())} />

//             {
//                 filteredList.map(
//                     (u) => (
//                         <div key={u.id} style={{
//                             maxWidth: "220px",
//                             padding: "16px",
//                             margin: "12px",
//                             border: "1px solid #ddd",
//                             borderRadius: "8px",
//                             boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
//                             textAlign: "center",
//                         }}>
//                             <p>
//                                 <img src={u.avatar_url} alt={u.login} style={{ width: "100%", borderRadius: "6px" }} />
//                             </p>
//                             <p>{u.login}</p>
//                             <p>
//                                 <a href={u.html_url} target="_blank">voir le profile "{u.login}"</a>
//                             </p>
//                         </div>
//                     )
//                 )
//             }
//         </>
//     );
// }



function DemoUseCallback() {
    const [count, setCount] = useState(0);
    const [groupe, setGroupe] = useState("DDWFS201");

    const saluer = useCallback(() => {
        console.log("Bonjour " + groupe);
    }, [groupe]);

    const refFunction = useRef(null);
    useEffect(() => {
        if (refFunction.current === null) {
            refFunction.current = saluer;
            return;
        }
        console.log(saluer === refFunction.current);
    })
    const hadnleCounter = () => {
        if(count === 7) {
            setGroupe("DDWFS203")
        }
        setCount(c => c + 1);
    }
    return <>
        {/* <h1>ref: {refFunction.current}</h1> */}
        <h1>count: {count}</h1>
        <button onClick={() => hadnleCounter()}>
            ++ {groupe}
        </button>
    </>;
}



export default function DemoHooks() {

    return (
        <div>
            <h1>Inscription</h1>
            {/* <form action="">
                <InputField label="Nom Complet: " name="nom" placeholder="Sasir le nom ........" type="text" />
                <InputField label="Email Complet: " name="email" placeholder="Sasir l'email ........" type="email" />
                <InputField label="Pot de passe: " name="pwd" placeholder="*******" type="password" />
            </form> */}
            {/* <TextManager /> */}
            <DemoUseCallback />
        </div>
    );
}