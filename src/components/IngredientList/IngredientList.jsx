const IngredientList = ({ ingredients, addToBurger }) => {
    return (
        <>
            <ul>
                {
                    ingredients.map((ingredient, index) => (
                        <>
                            <div style={{
                                backgroundColor: ingredient.color,
                                width: "500px",
                                margin: "10px",
                                borderRadius: "10px"

                            }}>
                                <li key={index} style={{ backgroundColor: ingredient.color }}>{ingredient.name}<button onClick={() => { addToBurger(ingredient) }}>+</button></li>
                                
                            </div>
                        </>

                    ))

                }

            </ul>
        </>
    )
};

export default IngredientList;