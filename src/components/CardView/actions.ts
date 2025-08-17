import { fetchGetCarData } from "../../apis/getCars";
import { CarModel } from "./props";


export const loadCarData = async (id: number, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>) => {
    // Lógica para carregar os dados do carro
    console.log("Carregando dados do carro...");

    try {
        await fetchGetCarData(id, setCarData);
    }
    catch (error) {
        console.error("Erro ao carregar dados do carro:", error);
        setCarData(null);
    }
}

export const handlePreviousItem = async (
    carData: CarModel | null,
    setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
    if (carData && carData.id > 1) {
        await fetchGetCarData(carData.id - 1, setCarData);
    }
};

export const handleNextItem = async (
    carData: CarModel | null,
    setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
    if (carData && carData.id < 10) {
        await fetchGetCarData(carData.id + 1, setCarData);
    }
};