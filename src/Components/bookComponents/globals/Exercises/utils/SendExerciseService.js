import  axios  from "axios";

async function SendExcerciseService(book, unit, id, exercises) {
    const url = "http://localhost:3000/exercises";
    try {

        const response = await axios.post(`${url}/${unit}`, {
            id,
            ...exercises
        });
        console.log("Data:", response.data)
    } catch (error) {
        console.error("Error:", error)

    }
}


export default SendExcerciseService;

