const BurgerStack = ({ removeFromBurger, stack }) => {
    return (
        <>

            <ul>
                {
                    stack.length === 0
                        ?
                        <><li>No Ingredients</li></>
                        :
                        stack.map((ingredient, index) => (
                            <>
                                <div style={{
                                    backgroundColor: ingredient.color,
                                    width: "500px",
                                    margin: "10px",
                                    borderRadius: "10px"

                                }}>
                                    <li key={index} >{ingredient.name}<button onClick={() => { removeFromBurger(ingredient) }}>X</button></li>

                                </div>
                            </>

                        ))

                }

            </ul>


        </>
    )

};

export default BurgerStack;