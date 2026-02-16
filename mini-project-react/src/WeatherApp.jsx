import Searchbox from "./Searchbox";
import InfoBox from "./infoBox";
import {useState} from "react";

export default function WeatherApp(){
    const [weatherInfo,setweatherInfo]=useState({
        city:"Delhi",
        feelslike:24.84,
        temp:25.05,
        tempMin:25.05,
        tempMax:25.05,
        humidity:47,
        weather:"haze"
    });

    let updateInfo=(newInfo)=>{
        setweatherInfo(newInfo);
    }

    return(
        <div style={{textAlign:"center"}}>
            <h2>Weather App By Sangita</h2>
            <Searchbox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}