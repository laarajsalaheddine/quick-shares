import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
const API_URL = "http://localhost:3001/products";

export default function DemoRedux() {
    const dispatch = useDispatch();
    const products = useSelector(state => state.items);
    useEffect(() => {
        const loadData = async () => {
            dispatch({ type: "FETCH_ITEMS_REQUEST" });
            try {
                const response = await fetch(API_URL);
                const data = await response.json();
                if (response.ok)
                    dispatch({ type: "FETCH_ITEMS_SUCCESS", payload: data });
                else
                    throw new Error(data.message || "Failed to fetch products");
            } catch (error) {
                dispatch({ type: "FETCH_ITEMS_FAILURE", payload: error.message });
            }
        }
        loadData();
    }, []);
    return (
        <div>
            <h1>Redux test</h1>
            {products.map(product => (
                <div key={product.id}>
                    <h2>[{product.id}] {product.name} --- {product.price}</h2>
                </div>
            ))}
        </div>
    );
};