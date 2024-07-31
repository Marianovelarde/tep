import { ListItem, ListItemText, Box } from "@mui/material"

export const ListIndexText = ({ children, boldText }) => {

    return (
            <ListItem sx={{fontSize:".75rem", margin:"0px", lineHeight:".9rem", padding:0}}><span style={{fontWeight: "700" }}>{boldText}</span> {children}</ListItem>

    )
}