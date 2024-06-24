import { Stack } from "@mui/material"
import Libro1 from '../Libro01/Unit-01/ModalExercises'
import Page80 from "../Components/Libros/Libro-01/Unit-1/Page80"
import Page98 from "../Components/Libros/Libro-01/Unit-3/Page98"
import Page12 from "../Components/Libros/Libro-01/Unit-2/Page12"
import Page86 from "../Components/Libros/Libro-01/Unit-2/Page86"
import Page14 from "../Components/Libros/Libro-01/Unit-2/Page14"
import Page82 from "../Components/Libros/Libro-01/Unit-2/Page82"


export const PageLibro = () => {
  return (
    <Stack sx={{display:'flex', alignItems:'center', justifyContent:'center'}}>
        {/* <Page80/> */}
        {/* <Page98/> */}
        {/* <Page12/> */}
        {/* <Page86/> */}
        {/* <Page14/> */}
        <Page82/>
    </Stack>
  )
}
