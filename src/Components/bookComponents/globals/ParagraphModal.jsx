/* 
        # Modo de uso
		
        Ej. parrafo azul en negrita
        <Paragraph bold={true} accent={true} align='center'> Texto de prueba centrado </Paragraph>
 */

        import { Colors } from '@/utils/Colors'
        import { Typography } from '@mui/material'
        
        export default function ParagraphModal({
            children,
            bold = false,
            italic = false,
            white = false,
            accent = false,
            margin = '0.5rem',
            align = 'left',
            fontSize,
        }) {
            let color = Colors.bookA2Paragraph.main
            if (white) {
                color = Colors.bookA2Paragraph.contrast
            }
            if (accent) {
                color = Colors.bookA2Paragraph.accent
            }
        
            return (
                <Typography
                    sx={{
                        fontSize: fontSize || { xs: '12px', sm: '1rem' },
                        color: color,
                        fontWeight: bold && 600,
                        margin: margin,
                        textAlign: align,
                        fontStyle: italic && 'italic',
                    }}
                >
                    {children}
                </Typography>
            )
        }
        