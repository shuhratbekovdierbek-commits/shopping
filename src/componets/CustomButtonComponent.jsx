export function CustomTitle({text, size, textColor, background, p, radius}){

    return (
        <div>
            <p style = {{
                size: size,
                color: textColor, 
                backgroundColor: background,
                padding: p,
                borderRadius: radius
            }}> {text}</p>
        </div>
    )
}