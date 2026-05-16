import { useState } from "react"



export const Year =()=>{
    const [year, setYear] = useState<number>(0);
    const [txtYear, setTxtYear] = useState<string>("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        setYear(Number(e.target.value))
    }
    const checkYear =()=>{
        if (year <= 0) {
            setTxtYear("Будь ласка, введіть коректний рік");
            return;
        }
        if((year%4 === 0 && year % 100 !== 0) || (year % 400 === 0)){
                setTxtYear("Ви народилися у високосний рік")
            }else{
                setTxtYear("Ви народилися не у високосний рік")
            }
    }
    

    return(<>
        <div className="container"> 
            <h2>Первір рік в який ти народився</h2>
            <div className="box_year">
                <div>
                    <input 
                        type="number" 
                        value={year === 0 ? "" : year} 
                        onChange={handleChange}/>
                    <button type="button" onClick={checkYear}>che
                    </button>
                </div>
                <p className="year_text">{txtYear}</p>
            </div>
        </div>
    </>)
}