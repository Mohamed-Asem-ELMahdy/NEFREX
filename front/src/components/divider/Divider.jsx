import './Divider.css';

export default function Divider({
    variant     = "1"        //{ 1, 2, 3, 4, 5, 6 }
}) 
{

    const classes = `DIVIDER dvr-${variant}`;

    return (
        <div className={classes}></div>
    );
}