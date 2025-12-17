import './Text.css';

export default function Text({
    as      = "div",                   //{ p,div,span,... }
    align   = "left",                  //{ left, center, right }
    variant = "body",                  //{ title1, title2, title3,... } 
    weight  = "regular",               //{ regular, medium, semi-bold, bold, heavy }
    color   = "light-opaque-primary",  //{ light-opaque-primary, light-opaque-secondary,... }
    children,                          //The text or inner content
}) 
{
    const Component = as;
    const classes = `TEXT text-${align} text-${variant} text-${weight} text-${color}`;
    
    return <Component className={classes}>{children}</Component>;
}
