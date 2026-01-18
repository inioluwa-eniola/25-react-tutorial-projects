import React from "react"
import data from "./data"

// Single selection accordion


export default function Accordion() {
    const [selected, setSelected] = React.useState(null)

    function handleSingleSelection(currentId) {
        console.log(currentId)
    }

    return (
        <div className="wrapper">
            <div className="accordion">
                {
                    data && data.length > 0 ? 
                    data.map (
                        (dataItem) => (
                            <div className="item">
                                <div onClick={() => handleSingleSelection(dataItem.id)} className="title">
                                    <h3>{dataItem.question}</h3>
                                    <span>+</span>
                                </div>
                            </div>
                            )
                        )
                    : <div>No data found!</div>
                }
            </div>
        </div>
    )
}